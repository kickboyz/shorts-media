#!/usr/bin/env python3
"""The studio kit without its listening tests, which run before a video gets here.
Usage (from the kit root):
  make.py voice  EP            narration + word timings from EP/script.json
  make.py stills EP t1 t2 ...  frames at those seconds -> EP/sheet.jpg (look at it!)
  make.py render EP [from to]  render frames, all cores -> EP/silent.mp4. A stopped render picks up where it was
  make.py patch EP from to     after a small edit: redraw only the pieces touching those seconds
  make.py finish EP NAME.mp4   sound + join + checks -> EP/NAME.mp4
EP is a folder such as episodes/bridge holding script.json and episode.js."""
import sys,os,json,re,time,base64,subprocess,threading,functools,http.server,glob
import numpy as np
ROOT=os.path.dirname(os.path.abspath(__file__));SR=48000
def serve(ep):
    class H(http.server.SimpleHTTPRequestHandler):
        def translate_path(s,p):
            p=p.split('?')[0]
            if p=='/' or p=='/index.html': return ROOT+'/kit/index.html'
            if p.startswith('/ep/'): return os.path.join(os.path.abspath(ep),p[4:])
            return ROOT+p
        def log_message(s,*a): pass
    h=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=h.serve_forever,daemon=True).start();return h.server_port
def wide(ep): return bool(json.load(open(ep+'/script.json')).get('wide'))
def browser(p,port,w=False):
    b=p.chromium.launch(channel="chrome",args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1920 if w else 1080,"height":1080 if w else 1920});log=[]
    pg.on("console",lambda m:log.append(m.text));pg.on("pageerror",lambda e:log.append(str(e)));pg.goto(f"http://127.0.0.1:{port}/"+("?wide=1" if w else ""))
    for _ in range(300):
        if pg.evaluate("window.ready||window.err") or any('Error' in l for l in log): break
        time.sleep(.2)
    if not pg.evaluate("window.ready"): sys.exit("PAGE ERROR: %s\n%s"%(pg.evaluate("window.err"),log[:8]))
    return b,pg
def ff(*a): subprocess.run(["ffmpeg","-y","-loglevel","error",*map(str,a)],check=True)
WHO='narrator'
def narrator(ep,S):
    """Returns take(line) -> audio, rate. "voice" in script.json: leave it out (or "narrator") for the channel's own voice. Any other name, such as "am_fenrir", is a Kokoro voice.
    "pace" speeds the channel voice up or down (1.06 in a Short, 1.0 in a long video)."""
    global WHO;import soundfile as sf
    who=S.get('voice','narrator');pace=S.get('pace',1.0 if S.get('wide') else 1.06)
    if who in('narrator','am_michael'):   # am_michael was the old voice, until Jan 2, 2027
        if not(os.path.exists(ROOT+'/vq/bin/python') and os.path.exists(ROOT+'/model/qwen06/model.safetensors')): subprocess.run(['bash',ROOT+'/setup.sh'])
        r=subprocess.run([ROOT+'/vq/bin/python',ROOT+'/kit/voice.py',ep]) if os.path.exists(ROOT+'/vq/bin/python') and os.path.exists(ROOT+'/model/qwen06/model.safetensors') else None
        if r and r.returncode==0:
            def take(L):
                o=f"{ep}/voice/_t.wav";ff("-i",f"{ep}/voice/{L['id']}.wav","-af",f"atempo={pace}",o);a,sr=sf.read(o);on=np.abs(a)>.02;g=.1/np.sqrt((a[on]**2).mean());return a*g*(1.19 if L is S['lines'][0] else 1),sr
            return take
        print("NEW VOICE DID NOT RUN: using the backup voice am_fenrir. Say so in the message to the owner.");who='am_fenrir'
    from kokoro_onnx import Kokoro
    WHO=who;k=Kokoro(ROOT+"/model/kokoro-v1.0.onnx",ROOT+"/model/voices-v1.0.bin");return lambda L:k.create(L['say'],voice=who,speed=S.get('speed',1.12),lang="en-us")
def voice(ep):
    import soundfile as sf
    S=json.load(open(ep+'/script.json'));take=narrator(ep,S)
    t=.12;words_out=[];cues={};trk=[]
    for L in S['lines']:
        say,show=L['say'],L.get('show',L['say']);a,sr=take(L)
        ix=np.where(np.abs(a)>.01)[0];a=a[max(0,ix[0]-400):ix[-1]+1200];d=len(a)/sr
        hop=int(sr*.01);e=np.array([np.sqrt((a[j:j+hop]**2).mean()) for j in range(0,len(a)-hop,hop)]);q=list(e<.012)+[False];runs=[];st=None
        for j,v in enumerate(q):
            if v and st is None: st=j
            if not v and st is not None:
                if j-st>=9 and st>5 and j<len(q)-6: runs.append((st*.01,j*.01))
                st=None
        W=show.split();w=[17 if re.search(r'\d{4}',z) else len(re.sub(r'\W','',z))+1.6+(4 if re.search(r'\d',z) else 0) for z in W]
        tot=sum(w);speech=d-sum(r[1]-r[0] for r in runs);used=set();anch=[]
        for j,z in enumerate(W[:-1]):
            if z[-1] not in '.,:?!;': continue
            fr=sum(w[:j+1])/tot;best=None
            for n,r in enumerate(runs):
                if n in used: continue
                sp=(r[0]-sum(y[1]-y[0] for y in runs if y[1]<=r[0]))/speech
                if abs(sp-fr)<.12 and (best is None or abs(sp-fr)<best[0]): best=(abs(sp-fr),n,r)
            if best: used.add(best[1]);anch.append((j,best[2]))
        anch=sorted(anch);anch=[A for i,A in enumerate(anch) if i==0 or A[1][0]>anch[i-1][1][0]]
        pts=[];s0=0;w0=0
        for j,r in anch+[(len(W)-1,(d-.03,d))]:
            ww=w[w0:j+1];kk=(r[0]-s0)/max(sum(ww),.1);X=s0
            for y in ww: pts.append((X,X+y*kk));X+=y*kk
            s0=r[1];w0=j+1
        cues[L['id']]=[round(t,3),round(t+d,3)];words_out+=[[z,round(t+p,3),round(t+q2,3),L['id']] for z,(p,q2) in zip(W,pts)];trk.append((t,a));t+=d+L.get('gap',.17)
    t+=S.get('tail',.7);json.dump({"voice":WHO,"dur":round(t,3),"cues":cues,"words":words_out},open(ep+"/timing.json","w"));m=np.zeros(int(t*sr)+sr)
    for s,a in trk: n=int(s*sr);m[n:n+len(a)]+=a
    sf.write(ep+"/narration.wav",m[:int(t*sr)],sr);print("duration %.1fs"%t);print(' '.join(f"{w[0]}@{w[1]:.2f}[{w[3]}]" for w in words_out))
def stills(ep,ts):
    from playwright.sync_api import sync_playwright
    port=serve(ep);os.makedirs(ep+'/stills',exist_ok=True);[os.remove(f) for f in glob.glob(ep+'/stills/*')]
    with sync_playwright() as p:
        b,pg=browser(p,port,wide(ep))
        for s in ts: open(f"{ep}/stills/{float(s):06.2f}.jpg","wb").write(base64.b64decode(pg.evaluate(f"shot({float(s)})")))
        b.close()
    n=len(ts);c=min(4 if wide(ep) else 6,n);ff("-pattern_type","glob","-i",ep+"/stills/*.jpg","-vf",f"scale={480 if wide(ep) else 340}:-1,tile={c}x{-(-n//c)}","-frames:v",1,ep+"/sheet.jpg");print(ep+"/sheet.jpg")
def seg(ep,i,n):
    """worker i of n: draws its share of the pieces listed in seg/plan.json and skips the ones already there"""
    from playwright.sync_api import sync_playwright
    todo=[q for j,q in enumerate(json.load(open(ep+'/seg/plan.json'))['pieces']) if j%n==i and not os.path.exists(q[2])]
    if not todo: return
    with sync_playwright() as p:
        b,pg=browser(p,serve(ep),wide(ep))
        for a,z,out in todo:
            tmp=out.replace('.mp4','.tmp.mp4');f=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-c:v","mjpeg","-framerate","30","-i","-","-vf","format=yuv420p","-c:v","libx264","-crf","21" if wide(ep) else "20","-preset","veryfast","-pix_fmt","yuv420p","-g","60","-r","30",tmp],stdin=subprocess.PIPE)
            for k in range(a,z): f.stdin.write(base64.b64decode(pg.evaluate(f"shot({k/30})")))
            f.stdin.close()
            if f.wait(): sys.exit("ffmpeg failed")
            os.rename(tmp,out);print(f"{out} done",flush=True)
        b.close()
def render(ep,a=None,z=None,keep=False):
    """Pieces of 20 s. A stopped render picks up where it was, as long as nothing it draws from has changed. keep=True (patch) redraws only the pieces touching a..z."""
    import hashlib
    N=int(json.load(open(ep+'/timing.json'))['dur']*30);part=a is not None and not keep;A=int(float(a)*30) if a else 0;Z=int(float(z)*30) if z else N;os.makedirs(ep+'/seg',exist_ok=True)
    n=max(2,min(8,os.cpu_count() or 2));lo,hi=(A,Z) if part else (0,N);step=600 if hi-lo>600*n else -(-(hi-lo)//n)
    pieces=[[k,min(k+step,hi),f"{ep}/seg/{k:06d}.mp4"] for k in range(lo,hi,step)]
    fp=hashlib.sha256(b''.join(open(f,'rb').read() for f in(ep+'/episode.js',ep+'/timing.json',ROOT+'/kit/lib.js'))+str(pieces).encode()).hexdigest()
    try: old=json.load(open(ep+'/seg/plan.json'))
    except Exception: old={}
    if keep and old.get('pieces')==pieces:
        for k,e,f in pieces:
            if k<Z and e>A and os.path.exists(f): os.remove(f)
    elif old.get('fp')!=fp: [os.remove(f) for f in glob.glob(ep+'/seg/*.mp4')]
    json.dump({"fp":fp,"pieces":pieces},open(ep+'/seg/plan.json','w'));t0=time.time();P=[subprocess.Popen([sys.executable,__file__,"_seg",ep,str(i),str(n)]) for i in range(n)]
    if any([p.wait() for p in P]): sys.exit("render failed")
    open(ep+'/seg/list.txt','w').write(''.join(f"file '{os.path.basename(q[2])}'\n" for q in pieces));ff("-f","concat","-safe",0,"-i",ep+"/seg/list.txt","-c","copy",ep+"/silent.mp4");print("rendered %d frames in %.0fs"%(hi-lo,time.time()-t0))
def sound(ep):
    import soundfile as sf
    from scipy.signal import butter,sosfilt,resample_poly
    from scipy.ndimage import uniform_filter1d
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p: b,pg=browser(p,serve(ep),wide(ep));Q=pg.evaluate("SOUND");b.close()
    D=json.load(open(ep+'/timing.json'))['dur'];N=int(D*SR);T=np.arange(N)/SR;rg=np.random.default_rng(3);ff("-i",ep+"/narration.wav","-af","highpass=f=75,equalizer=f=330:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=.9:g=1.5,equalizer=f=150:t=q:w=1:g=1.5,acompressor=threshold=0.06:ratio=4:attack=3:release=80:makeup=2.4,alimiter=limit=0.9:level=0",ep+"/narration_loud.wav");n,sr=sf.read(ep+'/narration_loud.wav');v=resample_poly(n,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=v/np.abs(v).max()*.9
    bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,a:sosfilt(butter(2,a,'low',fs=SR,output='sos'),x);noise=rg.standard_normal
    env=lambda a,b,fi=.3,fo=.4:np.clip(np.minimum((T-a)/fi,(b-T)/fo),0,1);X=np.zeros((2,N));tm=lambda d:np.arange(int(d*SR))/SR
    G={'whoosh':lambda:(lambda t:bp(noise(len(t)),400,3200)*np.sin(np.pi*t/.45)**2)(tm(.45)),'boom':lambda:(lambda t:np.sin(2*np.pi*(46*t+6*(1-np.exp(-t*18))))*np.exp(-t*4.5))(tm(1.1)),'thud':lambda:(lambda t:np.sin(2*np.pi*95*t*np.exp(-t*2))*np.exp(-t*16))(tm(.35)),
       'hit':lambda:(lambda t:bp(noise(len(t)),1000,2900)*np.exp(-t*38)*1.4+np.sin(2*np.pi*900*t)*np.exp(-t*30)*.35)(tm(.25)),'tick':lambda:(lambda t:bp(noise(len(t)),1600,4200)*np.exp(-t*60)*1.4+np.sin(2*np.pi*1300*t)*np.exp(-t*45)*.35)(tm(.09)),
       'powerdown':lambda:(lambda t:np.sin(2*np.pi*(240*t-125*t*t))*np.exp(-t*2.6)*.5)(tm(.9)),'riser':lambda:(lambda t:bp(noise(len(t)),500,5000)*(t/1.2)**2*.7)(tm(1.2)),'splash':lambda:(lambda t:bp(noise(len(t)),300,6000)*np.exp(-t*4)*np.clip(t/.02,0,1)*.8)(tm(1.0)),'beep':lambda:(lambda t:np.sin(2*np.pi*880*t)*np.clip(t/.005,0,1)*np.clip((.12-t)/.02,0,1)*.4)(tm(.12))}
    for h in Q['hits']:
        w=G[h[0]]();g=h[2] if len(h)>2 else .5;pn=h[3] if len(h)>3 else 0;i=max(0,int(h[1]*SR));w=w[:max(0,N-i)];X[0,i:i+len(w)]+=w*g*(1-max(0,pn));X[1,i:i+len(w)]+=w*g*(1+min(0,pn))
    lfo=.6+.4*np.sin(2*np.pi*.31*T)*np.sin(2*np.pi*.13*T+1);cr=bp(noise(N),1800,7500)*(rg.random(N//240+1).repeat(240)[:N]**4)*1.6
    BD={'wind':lambda c:bp(noise(N),180,900)*lfo,'rain':lambda c:bp(noise(N),2500,9000)*.05,'sparks':lambda c:cr,'rumble':lambda c:lp(noise(N),90)*3,'ocean':lambda c:lp(noise(N),700)*(.5+.5*np.sin(2*np.pi*.17*T))*.9,'hum':lambda c:(np.sin(2*np.pi*60*T)+.4*np.sin(2*np.pi*120*T))*.35}
    for b in Q['beds']:
        for c in(0,1): X[c]+=BD[b[0]](c)*env(b[1],b[2])*b[3]
    pl=lambda f,d=.5:(lambda t:(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*6))*np.exp(-t*7)*np.clip(t/.004,0,1))(tm(d))
    root=2**(Q.get('key',0)/12);dark=[[146.8,220,293.7,349.2],[116.5,174.6,233.1,293.7],[130.8,196,261.6,329.6],[110,164.8,220,277.2]];lite=[[174.6,220,261.6,349.2],[196,246.9,293.7,392],[130.8,196,261.6,329.6],[174.6,261.6,349.2,440]]
    m=np.zeros(N);bt=Q.get('beat',.27);tt=0.;k=0;brx=Q.get('brighten',1e9);pats=[[0,2,1,3,2,1,3,2],[0,1,2,3,2,1,2,1],[0,3,2,1,3,2,1,2],[0,2,3,2,1,3,2,1]];secs=Q.get('sections') or [[0,Q.get('key',0),Q.get('pattern',0),brx]]  # section: [from, key, pattern, brighten at]
    while tt<D-.4:
        se=[q for q in secs if tt>=q[0]] or [secs[0]];se=se[-1];root=2**(se[1]/12);pat=pats[se[2]%4];br=se[3] if len(se)>3 else 1e9
        if se[2]<0: tt+=bt;k+=1;continue
        c=(lite if tt>=br else dark)[int(tt//(bt*8))%4];i=int(tt*SR);p=pl(c[pat[k%8]]*root)[:N-i];m[i:i+len(p)]+=p*(.5 if k%8 else .8)
        if k%8==0: q=pl(c[0]*root/2,1.6)[:N-i];m[i:i+len(q)]+=q*.9
        tt+=bt;k+=1
    m=lp(m,2600);mg=.21*Q.get('music',1)*np.clip(T/.6,0,1)*np.clip((D-T)/.5,0,1);ve=np.sqrt(np.maximum(uniform_filter1d(v**2,4800),0));dk=1-.5*np.clip(ve/.12,0,1)
    mu=mg*(.15+.85*dk);o=np.stack([v+X[0]*.42*dk+m*mu,v+X[1]*.42*dk+np.roll(m,520)*mu],1);o=np.tanh(o)*.95;f=int(.25*SR);o[-f:]*=np.linspace(1,0,f)[:,None];sf.write(ep+'/mix.wav',o,SR);ff("-i",ep+"/mix.wav","-af","loudnorm=I=-12.6:TP=-1:LRA=7,aresample=48000",ep+"/mixn.wav")
def finish(ep,name):
    sound(ep);out=f"{ep}/{name}";ff("-i",ep+"/silent.mp4","-i",ep+"/mixn.wav","-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-shortest","-metadata","comment=voice: "+json.load(open(ep+'/timing.json')).get('voice','?'),"-movflags","+faststart",out)
    pr=json.loads(subprocess.run(["ffprobe","-v","error","-show_entries","stream=codec_name,width,height:format=size,duration","-of","json",out],capture_output=True,text=True).stdout);d=float(pr['format']['duration'])
    e=subprocess.run(["ffmpeg","-hide_banner","-i",out,"-vf","blackdetect=d=0.15,freezedetect=n=-60dB:d=1.5","-af","ebur128","-f","null","-"],capture_output=True,text=True).stderr
    bad=[l.strip() for l in e.splitlines() if 'black_start' in l or 'freeze_start' in l];lu=[l for l in e.splitlines() if ' I: ' in l][-1].split()[1]
    want=json.load(open(ep+'/timing.json'))['dur'];wd=wide(ep);ff("-i",out,"-vf",f"fps={48/d:.5f},scale=320:-1,tile=6x8" if wd else f"fps={24/d:.4f},scale=216:-1,tile=8x3","-frames:v",1,ep+"/check.jpg")
    v=pr['streams'][0];ok=(v['width'],v['height'])==((1920,1080) if wd else (1080,1920)) and abs(d-want)<.2 and not bad and (wd or d<175) and -16<float(lu)<-12
    print(json.dumps({"file":out,"ok":ok,"seconds":round(d,1),"mb":round(int(pr['format']['size'])/1e6,1),"loudness":lu,"problems":bad}));print("Now look at",ep+"/check.jpg")
    if not ok: sys.exit("video failed its checks")
c=sys.argv[1] if len(sys.argv)>1 else ''
if c=='voice': voice(sys.argv[2])
elif c=='stills': stills(sys.argv[2],sys.argv[3:])
elif c=='render': render(*sys.argv[2:])
elif c=='patch': render(sys.argv[2],sys.argv[3],sys.argv[4],True)
elif c=='_seg': seg(sys.argv[2],int(sys.argv[3]),int(sys.argv[4]))
elif c=='finish': finish(sys.argv[2],sys.argv[3])
else: print(__doc__)
