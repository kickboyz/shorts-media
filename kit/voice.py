"""The channel's narrator. Run by make.py voice:  vq/bin/python kit/voice.py EP
Reads EP/script.json, writes EP/voice/<line id>.wav (24 kHz). Every line is listened to by a speech recognizer and recorded again if a word is wrong or the tone jumps.
To record some lines again: vq/bin/python kit/voice.py EP id id ...
The voice itself is kit/voice.json: an invented voice, designed from a text description, not a copy of a real person."""
import sys,os,json,re,time,difflib,warnings;warnings.filterwarnings('ignore')
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));ep=sys.argv[1];only=sys.argv[2:];S=json.load(open(ep+'/script.json'));os.makedirs(ep+'/voice',exist_ok=True)
done=lambda L:os.path.exists(f"{ep}/voice/{L['id']}.wav") and os.path.exists(f"{ep}/voice/{L['id']}.txt") and open(f"{ep}/voice/{L['id']}.txt").read()==L['say']
if not only and all(done(L) for L in S['lines']): print("narration is already recorded");sys.exit()
import numpy as np,soundfile as sf,torch
from scipy.signal import resample_poly
V=json.load(open(ROOT+'/kit/voice.json'));REF=torch.tensor(V['codes']);HOME=V['home']  # HOME: middle pitch of the voice, Hz
import sherpa_onnx
from qwen_tts import Qwen3TTSModel
from qwen_tts.inference.qwen3_tts_model import VoiceClonePromptItem
torch.set_num_threads(os.cpu_count() or 2);d=ROOT+'/model/sherpa-onnx-whisper-base.en/base.en-'
asr=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',num_threads=2)
num=set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion percent point and a".split())
full={"they're":"they are","it's":"it is","that's":"that is","here's":"here is","you'd":"you would","you're":"you are","there's":"there is"}
def nm(t): t=t.lower().replace('\u2019',"'").replace('-',' ');t=' '.join(full.get(q.strip('.,?!:;'),q) for q in t.split());return [q for q in re.sub(r"[^a-z' ]",' ',t).split() if q not in num]
def hear(x):
    x=np.concatenate([np.zeros(4000),resample_poly(x,2,3),np.zeros(8000)]).astype('float32');s=asr.create_stream();s.accept_waveform(16000,x);asr.decode_stream(s);return s.result.text.strip()
def pitch(x,sr=24000):
    o=[];n=int(.04*sr)
    for i in range(0,len(x)-n,int(.03*sr)):
        w=x[i:i+n]*np.hanning(n)
        if np.sqrt((w**2).mean())<.015: continue
        a=np.correlate(w,w,'full')[n-1:];lo,hi=int(sr/400),int(sr/70);k=lo+a[lo:hi].argmax()
        if a[k]>.45*a[0]: o.append(sr/k)
    return float(np.median(o)) if o else HOME
m=Qwen3TTSModel.from_pretrained(ROOT+'/model/qwen06',device_map='cpu',dtype=torch.bfloat16)
w,sr=m.model.speech_tokenizer.decode([{"audio_codes":REF}]);P=[VoiceClonePromptItem(ref_code=REF,ref_spk_embedding=m.create_voice_clone_prompt(ref_audio=(w[0],sr),x_vector_only_mode=True)[0].ref_spk_embedding,x_vector_only_mode=False,icl_mode=True,ref_text=V['text'])]
bad=[]
for n,L in enumerate(S['lines']):
    f=f"{ep}/voice/{L['id']}.wav";j=f[:-3]+'txt'
    if (L['id'] not in only) if only else done(L): continue
    best=None;t=time.time();A=nm(L['say'])
    for k in range(5):
        torch.manual_seed(7+31*k+1000*len(only));w,sr=m.generate_voice_clone(text=L['say'],language='English',voice_clone_prompt=P,temperature=.75,top_p=.9,subtalker_temperature=.75,max_new_tokens=int(12.5*(4+len(L['say'])/7)));x=w[0]
        r=difflib.SequenceMatcher(None,A,nm(hear(x)),autojunk=False).ratio();st=12*abs(np.log2(pitch(x)/HOME));rate=len(L['say'])/(len(x)/sr);sc=r-.02*max(0,st-2)-(.3 if rate<9 or rate>24 else 0)
        if best is None or sc>best[0]: best=(sc,r,st,x)
        if r>=.93 and st<=3.5 and 9<=rate<=24: break
        if k>=2 and best[1]>=.9: break
    sf.write(f,best[3],sr);open(j,'w').write(L['say']);print(f"{L['id']} heard {best[1]:.0%}, tone {best[2]:.1f}, {len(best[3])/sr:.1f}s, {k+1} takes, {time.time()-t:.0f}s",flush=True)
    if best[1]<.8: bad.append(L['id'])
print("lines to respell in say:",bad or 'none')
