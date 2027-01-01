// ---------- shots
const S=[],T={};let at,start,sky,sea,cab,lav,whe,rnw,hal,can,nig,she,mes,dor,crs,eng,win,des,eye,eva,CH;
const go=(s,p0,p1,q0,q1,k,f=40)=>{if(s===lav)lav.B.visible=p0.x<-5;look(cam,p0.clone().lerp(p1,k),q0.clone().lerp(q1,k),f);return s};
const shot=(t,f,o)=>S.push([t,f,o]);
const lab=(txt,a,b,t0,t,p={})=>{const s=pop(t0,t,.28);if(s>0)tag(txt,a,b,{size:46,...p,s})},HB={bg:C.hot},AB={bg:C.glow,c:C.ink},TB={bg:C.wind};
const pin=(v,txt,s,p={},dy=-90)=>{if(s<=0)return;const[a,b]=P2(v,cam);x.save();x.globalAlpha=min(1,s);x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.moveTo(a,b);x.lineTo(a,b+dy*s);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(a,b,9*s,0,7);x.fill();x.restore();tag(txt,a,b+dy*s,{size:40,...p,s})};
const num=(n,a,b,s,r=38,c=C.hot)=>{if(s<=0)return;x.save();x.translate(a,b);x.scale(s,s);x.fillStyle=c;x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.font=`${r*1.05}px AB`;x.textAlign='center';x.textBaseline='middle';x.fillText(n,0,3);x.restore()};
const winF=(cx=960,dark=0)=>{x.save();x.beginPath();x.rect(0,0,W,H);x.roundRect(cx-330,-10,660,960,270);x.fillStyle=dark?'#1a2937':'#dde3e5';x.fill('evenodd');x.lineWidth=46;x.strokeStyle=dark?'#26394a':'#f1f4f4';x.beginPath();x.roundRect(cx-352,-32,704,1004,290);x.stroke();x.lineWidth=10;x.strokeStyle=dark?'#0d1824':'#b3c0c6';x.beginPath();x.roundRect(cx-328,-8,656,956,268);x.stroke();x.restore()};
const card=(t,t0,ttl,rows)=>{const s=pop(t0,t,.35);if(s<=0)return;x.save();x.translate(1330,470);x.scale(s,s);x.fillStyle='#fff';x.shadowColor='rgba(12,26,42,.35)';x.shadowBlur=40;x.shadowOffsetY=14;rr(-430,-250,860,500,28);x.fill();x.shadowColor='transparent';x.fillStyle=C.ink;rr(-430,-250,860,104,[28,28,0,0]);x.fill();x.fillStyle='#fff';x.font='800 40px DM';x.textAlign='left';x.textBaseline='middle';x.fillText(ttl,-390,-196);rows.forEach(([a,b,c,t1],i)=>{const y=-50+i*170;x.fillStyle='#5d6f7c';x.font='800 34px DM';x.fillText(a,-390,y-30);const u=pop(t1,t,.28);if(u>0){x.save();x.translate(-390,y+34);x.scale(u,u);x.fillStyle=c;x.font='62px AB';x.fillText(b,0,0);x.restore()}});x.restore()};
const gauge=(a,b,v,txt,sub,c=C.hot)=>{x.save();x.fillStyle='rgba(12,26,42,.9)';rr(a,b,500,176,22);x.fill();x.fillStyle='#fff';x.font='74px AB';const gw=x.measureText(txt).width;if(gw>440)x.font=`${floor(74*440/gw)}px AB`;x.textAlign='left';x.textBaseline='alphabetic';x.fillText(txt,a+30,b+82);x.fillStyle='rgba(255,255,255,.2)';rr(a+30,b+104,440,22,11);x.fill();x.fillStyle=c;rr(a+30,b+104,max(22,440*clamp(v)),22,11);x.fill();x.fillStyle='#b9c7cf';x.font='800 28px DM';x.fillText(sub,a+30,b+158);x.restore()};
const comma=n=>String(floor(n)).replace(/\B(?=(\d{3})+$)/g,',');
const spots=[['10',13,2.4,0],['9',7,2.3,1],['8',2,2.4,0],['7',-1.6,-2,2.2],['6',-3,1,14],['5',-5,2.4,0],['4',19.6,-.2,0],['3',14.3,.4,2],['2',4.6,-2.2,8],['1',-2.4,.5,2]].map(q=>[q[0],V3(q[1],q[2],q[3])]);
const skyAt=(p0,p1,q0,q1,f,o={})=>(t,u,k)=>{sky.upd(t,o.v);if(o.set)sunset(sky,o.set);o.fn&&o.fn(t,u,k);return go(sky,p0,p1,q0,q1,k,f)};
const seat=(cx=0)=>(t,u,k)=>{sky.upd(t);sky.p.bend(.5+sin(t*2.6)*.28);return go(sky,V3(5.4,1.9,2.5),V3(5.2,1.9,2.6),V3(-3.4,.1,12),V3(-3.4,.1,12),k,58)};
const cv=(o,p0,p1,q0,q1,f=50)=>(t,u,k)=>{cab.upd({t,...(typeof o==='function'?o(t,u,k):o)});return go(cab,p0,p1,q0,q1,k,f)};
const lv=(o,p0,p1,q0,q1,f=40)=>(t,u,k)=>{lav.upd({t,...(typeof o==='function'?o(t,u,k):o)});return go(lav,p0,p1,q0,q1,k,f)};
const gen=(st,o,p0,p1,q0,q1,f=40)=>(t,u,k)=>{st().upd(t,typeof o==='function'?o(t,u,k):o);return go(st(),p0,p1,q0,q1,k,f)};
const wh=(o,p0,p1,q0,q1,f=40)=>(t,u,k)=>{whe.upd({t,...(typeof o==='function'?o(t,u,k):o)});return go(whe,p0,p1,q0,q1,k,f)};
let spinA=0;const spin=t=>t*13;
async function setup(api){at=api.at;start=api.start;sky=SKY();sea=SEA();cab=CAB();lav=LAV();whe=WHEEL();rnw=RUN();hal=HALL();can=CAN();nig=NIGHT();she=SHELL();mes=MESH();dor=DOOR();crs=CARS();eng=ENG();win=WIN();des=DESK();eye=EYE();eva=EVAC();
const A=at,Q=start,on=(a,b)=>(t)=>ss(a,b,t);
CH=[[Q('b1'),'10','THE ASHTRAY'],[Q('c1'),'9','THE BLACK|TRIANGLE'],[Q('d1'),'8','THE LIGHTS|GO DOWN'],[Q('e1'),'7','THE TIRES|THAT LET GO'],[Q('f1'),'6','THE WINGS|BEND'],[Q('g1'),'5','THE CAN ABOVE|YOUR HEAD',Q('h0')],[Q('h1'),'4','THE LIGHTNING'],[Q('i1'),'3','THE DOOR NOBODY|CAN OPEN'],[Q('j1'),'2','THE ENGINE THEY|BREAK ON PURPOSE'],[Q('k1'),'1','THE HOLE IN|YOUR WINDOW',Q('m1')]];
// ----- intro
const t1=A('a1','ashtray'),t2=A('a1','law');
shot(0,lv((t)=>({open:eo(t1-.15,t1+.35,t)}),V3(1.75,1.62,1.0),V3(.95,1.32,.62),V3(0,1.42,.3),V3(0,1.2,.3),40),t=>{lab('WHY IS THIS HERE?',1540,560,-1,t,{size:60,...HB})});
shot(t2-.12,lv({open:1},V3(.8,1.28,.55),V3(.62,1.24,.42),V3(0,1.13,.3),V3(0,1.13,.3),38),t=>{big('REQUIRED BY LAW',300,130,{s:pop(t2,t),c:C.glow})});
shot(Q('a2'),cv({},V3(7.4,1.72,0),V3(5.6,1.7,0),V3(-4,1.15,0),V3(-4,1.15,0),55),t=>{const s=pop(A('a2','banned'),t,.25);if(s>0){x.save();x.translate(960,470);x.scale(s,s);x.lineWidth=44;x.strokeStyle=C.hot;x.beginPath();x.arc(0,0,215,0,7);x.stroke();x.beginPath();x.moveTo(-150,-150);x.lineTo(150,150);x.stroke();x.fillStyle='#fff';rr(-130,-24,190,48,8);x.fill();x.fillStyle=C.glow;rr(62,-24,66,48,8);x.fill();x.restore()}});
shot(A('a2','the'),lv({open:1},V3(1.5,1.5,1.1),V3(1.1,1.35,.8),V3(0,1.2,.3),V3(0,1.17,.3),36),t=>lab('STILL HERE',1430,380,A('a2','stayed'),t,{size:64,...AB}));
{const h=A('a2','ten');shot(A('a2',"it's"),skyAt(V3(21,9,26),V3(15,10,29),V3(1,0,2),V3(0,0,3),42),t=>spots.forEach(([n,v],i)=>{const[a,b]=P2(v,cam);num(n,a,b,pop(h-.3+i*.16,t,.3))}));}
shot(Q('a3'),cv({},V3(2.6,1.5,.4),V3(2.75,1.5,.95),V3(2.92,1.46,2),V3(2.92,1.48,2),44),t=>lab('?',1300,360,A('a3','triangle'),t,{size:90,...HB}));
shot(A('a3','a',1),gen(()=>win,{},V3(-1.9,.2,.9),V3(-.95,-.42,.32),V3(0,-.3,0),V3(0,-.53,0),36),t=>lab('DRILLED ON PURPOSE',1420,330,A('a3','drilled'),t,{size:52,...HB}));
shot(A('a3','a',2),gen(()=>can,(t,u)=>({pull:1,burn:.15+u*.16,flow:1}),V3(-1.4,1.2,6.2),V3(.3,.7,5.4),V3(.1,-.1,0),V3(.2,-.1,0),40),t=>big('250°C',300,170,{s:pop(A('a3','hot'),t),c:C.glow}));
shot(Q('a4'),skyAt(V3(-24,7,22),V3(-8,8,30),V3(0,0,2),V3(1,0,1),40));
shot(A('a4','number'),skyAt(V3(-2.2,.9,9),V3(-2.4,.6,4.2),V3(-2.4,.4,0),V3(-2.4,.5,0),38),t=>{const[a,b]=P2(V3(-2.4,.5,2),cam);num('1',a,b-170,pop(A('a4','one'),t),70);lab('10 THINGS. 1 REASON.',960,190,A('a4','all'),t,{size:58,...AB})});
// ----- 10 ashtray
shot(Q('b1'),lv({},V3(2.8,1.7,1.2),V3(2.2,1.6,1.0),V3(0,1.3,.1),V3(0,1.3,.1),40));
shot(Q('b2'),lv((t)=>({open:.5+.5*sin(t*1.4)}),V3(1.5,1.3,1.1),V3(1.15,1.25,.75),V3(0,1.2,.3),V3(0,1.15,.3),38));
shot(A('b2','rule')-.4,lv({open:0},V3(1.6,1.35,.2),V3(1.45,1.3,.1),V3(0,1.25,-.32),V3(0,1.22,-.34),40),t=>card(t,A('b2','rule')-.2,'U.S. RULE 14 CFR 25.853',[['Is smoking allowed on board?',"DOESN'T MATTER",C.hot,A('b2',"doesn't")],['Ashtray at the bathroom door?','REQUIRED','#0b8f5c',A('b2','goes')]]));
const B=V3(-14,0,0),bv=(a,b,c)=>V3(a-14,b,c);
shot(Q('b3'),lv({guy:1},bv(2.2,1.9,3.6),bv(1.5,1.8,3.1),bv(-.3,1.15,0),bv(-.3,1.25,0),40));
shot(A('b3','and'),lv({guy:1,panic:1},bv(.9,1.75,2.5),bv(.7,1.7,2.2),bv(-.3,1.4,0),bv(-.25,1.4,0),42),t=>lab('UH OH',1400,330,A('b3','panic'),t,{size:72,...HB}));
shot(Q('b4'),lv({guy:1,panic:.35},bv(1.9,1.6,2.9),bv(1.5,1.5,2.4),bv(.2,.75,.2),bv(.45,.6,.4),40));
{const h=A('b4','full');shot(h-.1,lv(t=>({fire:ss(A('b4','dry')-.1,A('b4','dry')+1,t)}),bv(1.6,1.5,2.3),bv(1.3,1.3,2.0),bv(.52,.55,.5),bv(.52,.7,.5),40),t=>lab('DRY PAPER',1360,330,h+.2,t,{size:60,...HB}));}
const cgP=(t,a)=>{const k=ss(a,a+1.1,t);return{open:1,cp:V3(lerp(.62,.13,k),lerp(1.42,1.13,k),.3),cr:lerp(1.2,2.35,k),lit:1-ss(a+1.2,a+1.9,t)}};
shot(Q('b5'),lv(t=>cgP(t,Q('b5')+.7),V3(1.35,1.5,1.05),V3(1.0,1.4,.8),V3(.08,1.18,.3),V3(.05,1.15,.3),36));
shot(A('b5',"isn't")-.45,lv({open:1,cp:V3(.13,1.13,.3),cr:2.35,lit:0},V3(1.7,1.7,.6),V3(1.9,1.75,.7),V3(0,1.38,.3),V3(0,1.4,.3),40),t=>{lab('NOT PERMISSION',1440,300,A('b5','permission')-.2,t,{size:54,...HB});lab('A BACKUP PLAN',1440,410,A('b5','backup'),t,{size:54,...AB})});
// ----- 9 triangle
shot(Q('c1'),cv({},V3(1.9,1.5,.2),V3(2.2,1.5,.6),V3(2.92,1.4,2),V3(2.92,1.42,2),44));
shot(Q('c2'),cv({},V3(3.6,1.5,-.3),V3(3.3,1.55,.7),V3(2.4,1.3,2),V3(2.9,1.46,2),46),t=>{const[a,b]=P2(V3(2.92,1.5,1.96),cam);x.save();x.lineWidth=9;x.strokeStyle=C.hot;x.beginPath();x.arc(a,b,120*pop(A('c2','above'),t),0,7);x.stroke();x.restore()});
{const h=A('c2','four');shot(A('c2','on')-.05,skyAt(V3(-3,26,16),V3(3,24,18),V3(0,0,1),V3(0,0,1),42,{fn:t=>sky.tr.forEach((q,i)=>{const s=pop(h+i*.28,t,.3);q.visible=s>0;q.scale.setScalar(max(.01,s))})}),t=>lab('2 ON EACH SIDE',1480,250,A('c2','two'),t,{size:54,...AB}));}
shot(Q('c3'),seat(),()=>winF());
shot(A('c3','so'),skyAt(V3(9,5,13),V3(7.5,3.6,12),V3(0,0,9),V3(0,-.3,9.5),40,{fn:()=>{sky.ice.visible=true}}),t=>lab('ICE?',1380,280,A('c3','ice'),t,{size:72,...TB}));
shot(A('c3','stuck')-.3,skyAt(V3(-13,6,13),V3(-12,4.6,11),V3(-3.5,-.6,5.5),V3(-3.5,-.6,5.5),40,{fn:t=>{sky.flap.visible=true;sky.flap.rotation.z=-.55+.03*sin(t*24)}}),t=>lab('STUCK FLAP?',1400,260,A('c3','stuck'),t,{size:62,...HB}));
shot(Q('c4'),(t,u,k)=>{const r=seat()(t,u,k);sky.hooks.forEach(q=>q.visible=true);return r},()=>winF());
shot(A('c4','little')-.3,skyAt(V3(2.6,2.4,4.4),V3(1.2,1.4,5.6),V3(-1,.2,10),V3(-1,.1,10),42,{fn:()=>sky.hooks.forEach(q=>q.visible=true)}),t=>sky.hooks.forEach((q,i)=>{if(i===1||i===2)pin(q.getWorldPosition(V3()).add(V3(0,.2,0)),'HOOK',pop(A('c4','hooks')+i*.15,t,.28),AB,-110+i*20)}));
const se=(k,p0,p1,q0,q1,f=40)=>(t,u,j)=>{sea.upd(t,typeof k==='function'?k(t):k);return go(sea,p0,p1,q0,q1,j,f)};
shot(Q('c5'),se(0,V3(-30,14,34),V3(-24,10,28),V3(0,1,3),V3(0,1,5),40));
shot(A('c5','people'),se(0,V3(-15,6,16),V3(-13,5,15),V3(-1.5,.8,7),V3(-1.5,.8,7.5),40));
shot(A('c5','and'),se(0,V3(2.2,1.5,5.4),V3(1.9,1.4,6.4),V3(-2.2,.8,8.6),V3(-2.2,.8,9.4),42),t=>lab('SLIPPERY',1440,300,A('c5','slippery'),t,{size:64,...TB}));
{const h=A('c5','rope');shot(A('c5','so'),se(t=>ss(h-.6,h+1.1,t),V3(4,4,4),V3(5,3.2,7),V3(-2.4,.8,8.6),V3(-2.2,.8,8.8),44));}
shot(A('c5','give')-.2,se(1,V3(-8,3.6,17),V3(-12,5.2,20),V3(-1.8,1,8),V3(-1.4,1,7),40));
// ----- 8 lights
const dk=(l,o={})=>({lights:l,out:'#24405e',outI:.5,...o});
shot(Q('d1'),cv(t=>dk(1-ss(Q('d1')+.9,Q('d1')+1.7,t)*.88),V3(7.2,1.75,0),V3(6.6,1.72,0),V3(-3,1.15,0),V3(-3,1.15,0),52));
shot(Q('d2'),cv(t=>dk(.14),V3(5.4,1.5,.05),V3(3.4,1.45,.02),V3(-4,1.15,.5),V3(-4,1.1,.5),50));
{const h=A('d2','and',1),n=cab.pp.find(m=>m.position.z>.6&&m.position.z<1.3&&m.position.x>-1.5&&m.position.x<3.4),q=V3(n.position.x,1.19,n.position.z);shot(h,cv(t=>dk(.3),q.clone().add(V3(1.5,.45,-.95)),q.clone().add(V3(1.2,.35,-.7)),q.clone(),q.clone(),40),t=>{const[a,b]=P2(q,cam),w=1-ss(A('d2','nap')-.35,A('d2','nap')-.1,t);for(let i=0;i<3;i++){const u=((t-h)*.7+i/3)%1;if(w>0)big('Z',b-120-u*210,60+u*90,{cx:a+90+u*170,a:Math.sin(u*PI)*w})}lab('NOT FOR NAPPING',960,200,A('d2','nap')-.35,t,{size:56,...HB})})}
{const h=A('d3','several');shot(Q('d3'),(t,u,k)=>{const d=ss(Q('d3')+.7,Q('d3')+1.5,t);eye.upd(t,{dark:d,dil:ss(h-.4,h+2.2,t)});return go(eye,V3(.5,.2,5.6),V3(.15,.1,4.6),V3(0,0,0),V3(0,0,.5),k,40)},t=>lab('TAKES SEVERAL MINUTES',960,210,h,t,{size:56,...AB}));}
{const h=A('d3','failed');shot(A('d3','if')-.1,cv(t=>{const p=t<h?1:0;return dk(t<h?(t>h-.35?.5+.5*sin(t*60):1):.085,{exit:ss(A('d3','find'),A('d3','door'),t)*.5,outI:.3})},V3(6.4,1.7,0),V3(5.2,1.65,0),V3(-6,1.2,0),V3(-6,1.2,0),50),t=>{const a=ss(h,h+.05,t);if(a>0){x.fillStyle=`rgba(2,6,12,${.55*a*(1-.45*ss(A('d3','find'),A('d3','door'),t))})`;x.fillRect(0,0,W,H)}lab('WHERE IS THE DOOR?',960,360,A('d3','right'),t,{size:60,...HB})});}
shot(Q('d4'),(t,u,k)=>{eye.upd(t,{dark:1,dil:1});return go(eye,V3(-.5,.2,4.9),V3(-.2,.1,4.3),V3(0,0,0),V3(0,0,.5),k,40)},t=>lab('READY EARLY',960,210,A('d4','ready'),t,{size:62,...AB}));
{const h=A('d4','shade');shot(A('d4',"it's"),cv(t=>({lights:.45,shades:1-ss(A('d4','ask')-.1,A('d4','ask')+1.3,t),out:'#bfe0ee'}),V3(1.6,1.45,-1.1),V3(1.3,1.4,-.3),V3(1.0,1.2,2),V3(1.0,1.15,2),50));}
{const h=A('d4','fire');shot(A('d4','if')-.1,cv(t=>({lights:.18,out:'#ff6a24',outI:.9+.35*sin(t*17)*sin(t*7),fireI:9+3*sin(t*19)}),V3(2.4,1.5,-.2),V3(2.1,1.45,.35),V3(.9,1.1,2),V3(.9,1.1,2),50),t=>lab('SOMEBODY HAS TO SEE IT',960,200,A('d4','somebody'),t,{size:52,...HB}));}
const ev=(p0,p1,q0,q1,f=40)=>(t,u,k)=>{eva.upd(t);return go(eva,p0,p1,q0,q1,k,f)},tm=t=>{const a=A('d5','show'),b=Q('e1')-.4,v=90*(1-clamp((t-a)/(b-a)));if(t>a)gauge(1370,60,v/90,`${Math.ceil(v)} SEC`,'to empty a full plane',C.glow)};
shot(Q('d5'),ev(V3(28,10,34),V3(24,8,30),V3(2,3,2),V3(2,3,3),40),tm);
shot(A('d5','full')-.3,ev(V3(20,3,15),V3(21,4,14),V3(13.5,2.8,4),V3(13.5,2.6,5),42),tm);
shot(A('d5','in',1)-.1,ev(V3(-17,5,20),V3(-15,4,17),V3(-7,2.5,4),V3(-7,2.4,5),42),t=>{tm(t);lab('IN THE DARK',420,300,A('d5','dark')-.2,t,{size:58,...AB})});
{const h=A('d5','using');shot(h-.05,ev(V3(8,30,28),V3(5,33,26),V3(2,3,2),V3(2,3,2),42),t=>{tm(t);eva.ex.forEach((e,i)=>{const[a,b]=P2(e.position,cam),s=pop(h+i*.12,t);if(s>0)tag(i%2?'SHUT':'OPEN',a,b-20,{s,size:38,...(i%2?HB:{bg:'#0b8f5c'})})})});}
// ----- 7 tires
shot(Q('e1'),wh({},V3(3.4,2.2,6),V3(2.6,1.9,5.4),V3(0,1.45,0),V3(0,1.45,0),40));
{const h=A('e2','200');shot(Q('e2'),wh(t=>({cars:t<h-.2?.001:clamp((t-h+.2)/2.4)}),V3(2.2,2.6,8.2),V3(1.2,2.2,7.4),V3(.6,1.45,0),V3(.6,1.45,0),40),t=>{lab('200 PSI',990,250,h,t,{size:60,...HB});lab('YOUR CAR: ABOUT 33',1440,540,A('e2',"that's")+.1,t,{size:44,...TB})});}
const ru=(v0,v1,ht,sm,p0,p1,q0,q1,f=42)=>(t,u,k)=>{rnw.upd(t,t*v0-(v0-v1)*u*k*.5+0,ht,sm);return go(rnw,p0,p1,q0,q1,k,f)};
{const h=A('e3','slamming');shot(Q('e3'),(t,u,k)=>{const b=ss(h-.1,h+.4,t);rnw.upd(t,t*62,b*.5,b);rnw.p.rotation.z=-.012*b;return go(rnw,V3(26,4,24),V3(12,3.4,25),V3(2,3.4,0),V3(0,3.4,0),k,42)});}
shot(A('e3','with')-.1,(t,u,k)=>{rnw.upd(t,t*48,1,1);return go(rnw,V3(-12,2.2,14),V3(-10,1.8,11),V3(-1.6,1.4,2),V3(-1.6,1.3,2),k,42)},t=>lab('FULL SPEED. FULL PLANE.',1400,250,A('e3','full')-.2,t,{size:48,...HB}));
{const h=A('e3','glow');shot(A('e3','the',1)-.1,wh((t)=>({cutaway:true,hubOn:0,heat:ss(h-.7,h+1.3,t),agit:2}),V3(2.4,2.2,5.4),V3(1.4,2.0,4.6),V3(0,1.5,0),V3(0,1.5,0),40),t=>lab('BRAKES',1430,330,h,t,{size:60,...HB}));}
{const h=A('e3','pressure');shot(A('e3','and',0),wh((t,u)=>({cutaway:true,hubOn:0,heat:1,agit:3+u}),V3(.6,2.7,4.2),V3(.2,2.6,3.6),V3(.4,1.9,0),V3(.4,2.0,0),40),t=>gauge(1330,60,.55+.4*ss(h,Q('e4'),t),'PRESSURE','inside the tire'));}
{const h=A('e4','explode');shot(Q('e4'),wh((t,u)=>t<h?{agit:4,swell:ss(0,h-Q('e4'),u)*(1+.12*sin(t*29))}:{burst:max(.001,(t-h)*.75)},V3(2.8,2.0,6.6),V3(2.6,1.9,6.2),V3(0,1.4,0),V3(0,1.4,0),42),t=>{const a=t>h?1-clamp((t-h)/.35):0;if(a>0){x.fillStyle=`rgba(255,244,220,${a*.85})`;x.fillRect(0,0,W,H)}});}
shot(Q('e5'),wh({cutaway:true,hubOn:1},V3(2.6,3.0,5.2),V3(1.7,2.7,3.7),V3(.2,1.5,0),V3(.45,1.75,0),40),t=>{const q=V3(cos(.62)*.9,sin(.62)*.9+1.48,.12);pin(q,'MELTING PLUG',pop(A('e5','plugs'),t),{...AB,size:46},-190)});
{const h=A('e5','give');shot(A('e5','when'),wh(t=>({cutaway:true,hubOn:1,heat:.55,melt:ss(h-1.2,h+.5,t),flat:.25*ss(h+.4,h+2,t),agit:3}),V3(1.8,2.9,2.6),V3(1.5,2.6,2.0),V3(.6,1.95,0),V3(.6,1.9,0),40));}
{const h=A('e5','flat');shot(A('e5','and',0),wh(t=>({cutaway:true,hubOn:1,heat:.3*(1-ss(h,h+2,t)),melt:1,flat:lerp(.22,1,ss(h-.6,h+2.2,t))}),V3(2.8,1.9,6),V3(2.2,1.7,5.4),V3(0,1.2,0),V3(0,1.1,0),40),t=>lab('LETS GO QUIETLY',1420,300,A('e5','quietly'),t,{size:56,...TB}));}
shot(Q('e5b'),wh({cutaway:true,hubOn:1,agit:1.4},V3(-1.6,2.8,4.4),V3(-.2,2.7,3.6),V3(.3,1.7,0),V3(.45,1.95,0),40),t=>lab('NITROGEN, NOT AIR',1430,260,A('e5b','nitrogen'),t,{size:54,...TB}));
{const h=A('e5b','fire');shot(A('e5b','because'),(t,u,k)=>{lav.upd({t,fire:.35+.65*ss(A('e5b','oxygen'),h+.4,t)});return go(lav,bv(1.35,1.2,1.9),bv(1.2,1.2,1.7),bv(.55,.75,.5),bv(.55,.8,.5),k,38)},t=>lab('OXYGEN FEEDS FIRE',1430,260,A('e5b','oxygen'),t,{size:54,...HB}));}
shot(Q('e6'),wh({cutaway:true,hubOn:1,heat:.12},V3(1.9,2.6,2.6),V3(1.35,2.3,1.6),V3(.7,2.0,0),V3(.72,2.0,0),40),t=>{lab('WEAKEST PART',1420,270,A('e6','weakest'),t,{size:58,...HB});lab('= SAFETY FEATURE',1420,380,A('e6','safety'),t,{size:58,...AB})});
// ----- 6 wings
const hl=(b,o,p0,p1,q0,q1,f=42)=>(t,u,k)=>{hal.upd(t,typeof b==='function'?b(t):b,typeof o==='function'?o(t):o);return go(hal,p0,p1,q0,q1,k,f)};
shot(Q('f1'),hl(t=>.6+.6*sin(t*2),{},V3(52,10,14),V3(48,9,10),V3(0,6,0),V3(0,6,0),42));
shot(Q('f2'),seat(),()=>winF());
shot(A('f2','felt')-.1,skyAt(V3(17,3,24),V3(12,2,25),V3(-3,0,8),V3(-3,0,9),40,{fn:t=>{sky.p.position.y=sin(t*5)*.35;sky.p.bend(.5+sin(t*6)*1.0)}}));
shot(Q('f3'),hl(0,{},V3(30,20,46),V3(25,15,42),V3(0,7,4),V3(0,7,4),42));
{const h=A('f3','pull');shot(A('f3','hook'),hl(t=>1.5*ss(h-.3,h+1.2,t),{},V3(6,15,33),V3(4,12,31),V3(-4,8,17),V3(-4,7,17),42));}
const pc=t=>{const a=A('f3','rule'),b=A('f3','hold');return lerp(1.5,5.08,ss(a,b,t))},pq=t=>gauge(1370,60,pc(t)/5.08,`${floor(lerp(44,150,(pc(t)-1.5)/3.58))}%`,'of the worst load ever expected');
shot(A('f3','the',1)-.05,hl(pc,{},V3(50,7,0),V3(46,8,0),V3(0,7,0),V3(0,7,0),46),pq);
shot(A('f3','that'),hl(pc,{},V3(-18,5,38),V3(-14,6,34),V3(-4,7,14),V3(-4,7.6,15),42),pq);
{const h=A('f3','hold');shot(h-.4,hl(t=>5.08,{},V3(44,6,-14),V3(43,6,-9),V3(0,7,0),V3(0,7,0),44),t=>{const n=clamp(floor((t-h-.1)/.55)+1,0,3);if(t>h)big(`${n} SEC`,300,170,{s:pop(h+.1+(n-1)*.55,t,.2)||1,c:C.glow})});}
const h25=A('f4','25');{shot(Q('f4'),hl(t=>5.08*ss(Q('f4'),A('f4','up')+.5,t),{},V3(34,8,34),V3(30,8,36),V3(-2,7,6),V3(-3,7,9),42));}
shot(h25-.7,hl(5.08,t=>({ruler:ss(h25-.5,h25+.3,t)}),V3(16,7,40),V3(13,7,38),V3(-3,6.6,18),V3(-3,6.6,18),36),t=>big('25 FEET',250,150,{s:pop(h25,t),c:C.glow}));
{const h=A('f4',"that's");shot(h-.05,hl(5.08,t=>({ruler:1,house:pop(A('f4','as'),t,.45)}),V3(16,6,43),V3(14,6,41),V3(-1,5.6,18),V3(-1,5.6,18),38));}
shot(Q('f5'),hl(5.08,{},V3(48,12,24),V3(40,10,30),V3(0,7,0),V3(0,7,0),42),t=>big('THEY HELD',300,150,{s:pop(A('f5','held'),t),c:C.glow}));
shot(A('f5','so'),seat(),()=>winF());
// ----- 5 can
shot(Q('g1'),cv({},V3(4.6,1.15,.25),V3(4.2,1.15,.3),V3(2.3,1.8,1.2),V3(2.3,1.85,1.2),50));
{const h=A('g2','drop');shot(Q('g2'),cv(t=>({masks:max(0,t-h+.35)}),V3(6.4,1.6,.0),V3(5.0,1.5,.1),V3(-1,1.35,-.4),V3(-1,1.3,-.4),52));}
shot(A('g2','but'),cv(t=>({masks:3+t-A('g2','but')}),V3(4.6,1.5,-.1),V3(4.2,1.5,.0),V3(2.0,1.5,1.0),V3(2.0,1.58,1.0),46),t=>lab('NO OXYGEN TANK',1400,250,A('g2','tank')-.3,t,{size:58,...HB}));
shot(Q('g3'),gen(()=>can,{},V3(-3.4,1.6,5),V3(-1.4,.9,6),V3(0,-.2,0),V3(0,-.2,0),40),t=>lab('A CAN OF CHEMICALS',960,220,A('g3','chemicals')-.3,t,{size:56,...AB}));
{const h=A('g3','pull');shot(A('g3',"it's"),gen(()=>can,t=>({pull:.12*max(0,sin(t*7))}),V3(-3.6,-.3,4.2),V3(-3.2,-.2,3.6),V3(-2.2,-.35,0),V3(-2.1,-.3,0),40));}
{const h=A('g4','sets');shot(Q('g4'),gen(()=>can,t=>({pull:ss(h-.35,h,t),spark:ss(h,h+.15,t)*(1-.6*ss(h+.4,h+1.2,t))*(1+.2*sin(t*40)),burn:.09*ss(A('g4','spark'),A('g4','the',0),t)}),V3(-3,.5,4.6),V3(-2.4,.4,4),V3(-1.5,-.1,0),V3(-1.4,0,0),40));}
const bn=t=>lerp(.06,.55,ss(A('g4','the',0),Q('g5'),t));
shot(A('g4','the',0),gen(()=>can,t=>({pull:1,burn:bn(t),flow:ss(A('g4','react'),A('g4','comes'),t)}),V3(-1.6,1.4,5.2),V3(.8,1.0,5.4),V3(-.2,0,0),V3(.5,-.2,0),40),t=>lab('OXYGEN',1430,300,A('g4','oxygen'),t,{size:64,...TB}));
{const h=A('g4','250');shot(A('g4','it'),gen(()=>can,t=>({pull:1,burn:bn(t),flow:1,oven:pop(A('g4',"that's")-.35,t,.4)}),V3(.2,.9,6.4),V3(.3,-.1,8.6),V3(.1,0,0),V3(.2,-1.1,0),40),t=>big(`${floor(lerp(20,250,ss(A('g4','hotter')-.3,h+.5,t)))}°C`,250,170,{c:t>h?C.hot:'#fff',cx:1500}));}
shot(A('g4','above')-.1,cv({masks:9},V3(3.9,1.42,-.2),V3(3.6,1.4,-.1),V3(2.0,1.55,1.1),V3(2.0,1.6,1.1),44),t=>lab('ROW 12',1380,300,A('g4','row'),t,{size:64,...HB}));
shot(Q('g5'),cv({masks:12},V3(5.2,1.55,-.3),V3(4.8,1.5,-.2),V3(1.6,1.2,.7),V3(1.6,1.22,.7),48),t=>lab('BURNING SMELL = NORMAL',960,210,A('g5','burning'),t,{size:52,...AB}));
{const h=A('g6','12');shot(Q('g6'),gen(()=>can,(t,u,k)=>({pull:1,burn:lerp(.45,1,ss(0,.85,k)),flow:1-ss(.82,.97,k)}),V3(-1.2,1.4,5.8),V3(1.2,.9,5.6),V3(.2,-.1,0),V3(.4,-.2,0),40),t=>{lab('NO OFF SWITCH',960,220,A('g6','nobody'),t,{size:56,...HB});lab('12 TO 20 MINUTES',960,330,h,t,{size:56,...AB})});}
const hg=A('g7',"they're")-.1,alt=t=>lerp(35000,10000,ss(hg,A('g7','where')+.3,t));
shot(Q('g7'),cv({masks:14},V3(6.8,1.7,0),V3(6.0,1.65,0),V3(-3,1.2,0),V3(-3,1.2,0),54));
shot(hg,(t,u,k)=>{sky.upd(t,26);const d=ss(hg,hg+.9,t)*(1-ss(A('g7','where')-.2,A('g7','where')+1,t));sky.p.rotation.z=-.3*d;sky.p.position.y=2-4*u/5;return go(sky,V3(16,4,30),V3(10,3,31),V3(0,0,0),V3(0,-1,0),k,42)},t=>gauge(1370,60,alt(t)/35000,`${comma(floor(alt(t)/100)*100)} FT`,t>A('g7','where')?'air you can breathe':'diving',C.wind));
// ----- half way
shot(Q('h0'),skyAt(V3(26,6,20),V3(10,7,30),V3(0,0,0),V3(0,0,2),40,{set:.95}),t=>{big('5 DOWN',290,150,{s:pop(A('h0','five')-.1,t)});big('5 TO GO',450,150,{s:pop(A('h0','from')-.2,t),c:C.glow})});
// ----- 4 lightning
const fk=(t,a,d=.55)=>{const u=t-a;return u<0||u>d?0:(1-u/d)*(.55+.45*abs(sin(u*46)))+(u<.06?.3:0)};
const nt=(o,p0,p1,q0,q1,f=42)=>gen(()=>nig,o,p0,p1,q0,q1,f);
shot(Q('h1'),nt(t=>({f:min(1,fk(t,Q('h1')+.12,.8)),seed:3}),V3(26,5,28),V3(23,4,27),V3(0,1,0),V3(0,1,0),42));
shot(Q('h2'),nt(t=>({f:min(1,fk(t,A('h2','dodging')+.25,.6)),seed:2,wt:true}),V3(32,2,10),V3(27,2,12),V3(4,0,2),V3(4,0,2),42));
{const h=A('h2','hit');shot(A('h2','on'),nt(t=>({f:min(1,fk(t,h,.9)),seed:5}),V3(14,7,36),V3(10,6,34),V3(0,2,0),V3(0,2,0),46),t=>lab('AT LEAST ONCE A YEAR',960,190,A('h2','once')-.15,t,{size:56,...AB}));}
{const h=A('h2','sets');shot(A('h2','and')-.05,nt(t=>({f:min(1,fk(t,A('h2','charged'),1.1)),run:t<A('h2','charged')?.5*ss(h,h+1.5,t):0,seed:9,v:24}),V3(-22,-3,26),V3(-14,-2,28),V3(2,1,0),V3(3,1,0),44),t=>lab('THE PLANE SETS IT OFF',960,190,h-.1,t,{size:52,...HB}));}
{const h=A('h3','200000');shot(Q('h3'),nt(t=>({f:.55+.45*abs(sin(t*21)),seed:11}),V3(38,4,18),V3(33,3,18),V3(14,5,0),V3(14,4,0),44),t=>big(`${comma(200000*ss(h-.6,h+.5,t))} AMPS`,250,150,{s:pop(h-.7,t),c:C.glow}));}
shot(A('h3','it'),nt(t=>({f:.6+.4*abs(sin(t*23)),seed:4,wt:t>A('h3','or')-.05}),V3(34,6,30),V3(30,6,34),V3(8,3,6),V3(6,3,9),46));
shot(A('h3','runs'),nt(t=>({f:.12+.06*abs(sin(t*23)),run:1,seed:6}),V3(12,5,19),V3(-10,6,20),V3(8,0,0),V3(-8,1,0),42));
shot(A('h3','jumps'),nt(t=>({f:.65+.35*abs(sin(t*25)),run:.8,seed:8}),V3(-30,9,18),V3(-31,8,21),V3(-18,6,0),V3(-19,6.5,0),42),t=>lab('OUT THE TAIL',1430,300,A('h3','tail')-.15,t,{size:56,...AB}));
shot(Q('h4'),gen(()=>she,1,V3(9,2,4.4),V3(7.4,1.0,2.4),V3(0,0,0),V3(0,.1,0),42));
shot(Q('h5'),gen(()=>mes,{metal:1},V3(3,3.6,5.6),V3(2.4,3.2,5.2),V3(0,.1,0),V3(0,.1,0),40),t=>lab('METAL SKIN',960,200,A('h5','metal'),t,{size:56,...TB}));
{const h=A('h5','carbon');shot(A('h5','some'),gen(()=>mes,{metal:0},V3(-3,3.4,5.4),V3(-2.2,3,5),V3(0,.1,0),V3(0,.1,0),40),t=>{lab('CARBON FIBER',960,200,h,t,{size:56});lab('STUCK',960,310,A('h5',"doesn't"),t,{size:52,...HB})});}
{const h=A('h5','thin');shot(A('h5','so',1)-.05,gen(()=>mes,t=>({metal:0,m:ss(h-.3,h+1,t),p:ss(A('h5','just')-.1,A('h5','just')+.9,t)}),V3(3.6,3.8,5.6),V3(2.6,3.4,5.2),V3(0,.6,0),V3(0,.2,0),40),t=>lab('METAL MESH',960,200,A('h5','layer'),t,{size:56,...HB}));}
// ----- 3 door
const dv=(o,p0,p1,q0,q1,f=42)=>gen(()=>dor,o,p0,p1,q0,q1,f);
shot(Q('i1'),dv({press:0,tug:0},V3(-3.6,1.8,4.2),V3(-3.0,1.7,3.8),V3(-.2,1.2,-.8),V3(-.2,1.2,-.8),46));
shot(Q('i2'),dv(t=>({press:0,tug:ss(A('i2','tries'),A('i2','tries')+.6,t)}),V3(-2.6,1.9,3.4),V3(-2.0,1.8,2.9),V3(-.5,1.2,-.8),V3(-.5,1.2,-.8),44));
shot(A('i2','up'),skyAt(V3(26,3,16),V3(23,2,12),V3(9,.3,0),V3(11,.3,0),36),t=>{pin(V3(14.3,.8,2),"WON'T OPEN",pop(A('i2',"can't"),t),{...HB,size:46},-170)});
shot(A('i2','and'),dv({press:0,tug:1},V3(-1.2,1.6,2.2),V3(-1.0,1.55,1.9),V3(-.3,1.25,-.8),V3(-.3,1.25,-.8),42),t=>lab('NOT JUST THE LOCK',1420,240,A('i2','lock')-.3,t,{size:52,...HB}));
shot(Q('i3'),dv(t=>({press:ss(Q('i3')+.3,Q('i3')+1.5,t)}),V3(-2,2.2,6.4),V3(-1.7,1.9,5.8),V3(-.6,1.2,-.8),V3(-.5,1.2,-.8),42));
{const h=A('i3','8');shot(A('i3','the',1)-.05,dv({press:1},V3(-1.9,1.5,3.6),V3(-1.6,1.45,3.2),V3(-.4,1.2,-.7),V3(-.4,1.2,-.7),42),t=>lab('8 POUNDS PER SQUARE INCH',1330,190,h,t,{size:46,...TB}));}
{const h=A('i3','and');shot(h-.05,dv({press:0},V3(3.4,1.8,2.2),V3(3.2,1.6,1.4),V3(0,1.2,-.85),V3(0,1.2,-.85),42),t=>{const n=ss(h,A('i3','inches')+.4,t);x.save();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;for(let i=0;i<=14;i++)for(let j=0;j<24;j++){if((i*24+j)/360>n)continue;const a=P2(V3(.17,.22+j*1.96/24,-D3*i/14),cam),b=P2(V3(.17,.22+(j+1)*1.96/24,-D3*i/14),cam);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();if(i<14){const c=P2(V3(.17,.22+j*1.96/24,-D3*(i+1)/14),cam);x.beginPath();x.moveTo(...a);x.lineTo(...c);x.stroke()}}x.restore();lab('ABOUT 3,000 SQUARE INCHES',960,190,A('i3','lot'),t,{size:48,...AB})});}
const cE=A('i4','24000')+1.1,ck=t=>clamp((t-Q('i4')-.1)/(cE-Q('i4')-.1))*6.1;{shot(Q('i4'),(t,u,k)=>{crs.upd(t,ck(t));return go(crs,V3(10,3.6,13),V3(11.5,8,18),V3(0,3.4,0),V3(0,6.6,0),.12*k+.88*ss(1.2,5.6,ck(t)),42)},t=>big(`${comma(24000*clamp(ck(t)/6))} LB`,260,140,{cx:1500,c:C.glow}));}
shot(Q('i5'),dv({press:.6},V3(-.3,1.5,5.2),V3(-.1,1.4,4.4),V3(-.1,1.2,0),V3(-.1,1.2,0),42));
{const h=A('i5','bigger');shot(A('i5',"they're",0),dv({press:0},V3(.6,2.9,2.6),V3(.35,2.7,2.1),V3(0,2.1,0),V3(0,2.1,0),40),t=>{const a=pop(h,t);if(a>0){const p=P2(V3(-.17,2.42,0),cam),q=P2(V3(.15,2.2,0),cam);x.save();x.strokeStyle=C.glow;x.lineWidth=14*a;x.lineCap='round';x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.restore()}lab('WIDER ON THE INSIDE',1380,210,h,t,{size:50,...AB})});}
shot(A('i5','so'),dv(t=>({press:lerp(.4,1.7,ss(A('i5','so'),A('i5','tighter')+.4,t))}),V3(-1.1,1.6,4.8),V3(-.9,1.5,4.3),V3(-.3,1.2,0),V3(-.3,1.2,0),42),t=>lab('MORE PUSH, TIGHTER SEAL',1330,190,A('i5','tighter')-.2,t,{size:48,...TB}));
{const h=A('i5','pull');shot(A('i5','to'),dv(t=>({press:1.4,tug:1,pull:ss(h-.2,h+.4,t)}),V3(-1.8,2.0,5.0),V3(-1.6,1.9,4.6),V3(-.7,1.5,-.4),V3(-.7,1.5,-.4),42),t=>lab('YOU',1050,150,h,t,{size:50,...HB}));}
shot(Q('i5b'),skyAt(V3(-10,1,30),V3(-2,2,31),V3(1,0,0),V3(1,0,0),40),t=>lab('2 PSI',960,190,A('i5b','2'),t,{size:64,...TB}));
shot(A('i5b','one'),dv({press:.35,tug:1},V3(-3.0,1.7,2.8),V3(-2.6,1.65,2.5),V3(-.5,1.2,-.8),V3(-.5,1.2,-.8),42),t=>lab('STILL STUCK',1420,230,A('i5b','more'),t,{size:60,...HB}));
{const h=A('i6','one');shot(Q('i6'),dv(t=>({press:0,groundOn:true,open:ss(h-.2,A('i6','hand')+.3,t)}),V3(4.6,2.6,6.4),V3(4.0,2.2,5.8),V3(.1,1.0,-.8),V3(.3,.9,-.8),46),t=>lab('ONE PERSON',1430,220,h,t,{size:58,...AB}));}
// ----- 2 engine
const en=(o,p0,p1,q0,q1,f=40)=>gen(()=>eng,o,p0,p1,q0,q1,f);
shot(Q('j1'),en(t=>({spin:spin(t),rel:-100}),V3(5.6,1.4,3.8),V3(5,1.1,3.4),V3(.2,0,0),V3(.2,0,0),40));
shot(Q('j2'),en(t=>({spin:spin(t),rel:-100}),V3(4.4,.3,1.6),V3(3,.15,.7),V3(.6,0,0),V3(.7,0,0),40));
{const h=A('j2','loose');shot(A('j2','if')-.05,en(t=>({spin:.35*(t-h),rel:max(-1,(t-h)*.16)}),V3(3.1,.5,1.0),V3(2.8,.55,.8),V3(.75,.25,0),V3(.75,.35,0),36),t=>lab('ONE LOOSE BLADE',1430,240,h-.4,t,{size:54,...HB}));}
shot(Q('j3'),en(t=>({spin:spin(t),rel:-1,shake:.25}),V3(-4,2.4,8),V3(1,2.2,8.6),V3(0,0,-.3),V3(.2,0,-.3),42),t=>lab('ENGINE TEST',960,190,A('j3','new'),t,{size:56}));
const RL=A('j3','go');shot(A('j3','run')-.1,en(t=>({spin:spin(t),rel:-1,shake:.4}),V3(4.6,.5,2.2),V3(3.6,.35,1.4),V3(.5,0,0),V3(.6,0,0),40),t=>gauge(1370,60,.9+.1*sin(t*9)*.3,'FULL SPEED','fan at maximum'));
shot(A('j3','let')-.1,en(t=>({spin:.5*(t-RL),rel:t<RL?-.5:(t-RL)*.32,shake:t<RL?.1:.7}),V3(3.0,.55,.9),V3(2.7,.6,.75),V3(.75,.3,0),V3(.78,.35,0),36),t=>lab('ON PURPOSE',1430,240,A('j3','purpose')-.2,t,{size:60,...HB}));
{const h=A('j4','catch');shot(Q('j4'),en(t=>({spin:.6*(t-Q('j4'))+.2,rel:.2+(t-Q('j4'))*.16,shake:.5}),V3(2.5,1.0,.5),V3(2.3,.95,.45),V3(.78,.5,0),V3(.78,.55,0),38),t=>lab('CAUGHT',1430,240,h,t,{size:66,...AB}));}
const jt=t=>{const a=A('j4','and',0),b=A('j4','seconds')+.6,v=15*clamp((t-a)/(b-a));gauge(1370,60,v/15,`${floor(v)} / 15 SEC`,'it has to hang on',C.glow)};
shot(A('j4','and',0),en(t=>({spin:spin(t)*.6,rel:2+(t-A('j4','and',0)),shake:1.7}),V3(4.6,1.1,4.6),V3(5,1.2,5),V3(0,.1,0),V3(0,.1,0),42),jt);
shot(A('j4','hang')-.1,en(t=>({spin:spin(t)*.4,rel:4+(t-A('j4','hang')),shake:1.3}),V3(-5,1.6,5.2),V3(-4.4,1.6,5.6),V3(0,.2,-.4),V3(0,.2,-.4),42),jt);
shot(A('j4','no'),en(t=>({spin:t*2.5,rel:20,shake:.6}),V3(5.4,1.6,4.6),V3(5.0,1.6,4.4),V3(-.1,.5,-.3),V3(-.1,.6,-.3),42),t=>{lab('NO FIRE',420,330,A('j4','fire')-.2,t,{size:60,bg:'#0b8f5c'});lab('STILL ATTACHED',420,440,A('j4','wing')-.5,t,{size:52,bg:'#0b8f5c'})});
shot(Q('j5'),skyAt(V3(17,-3,18),V3(13,-2.4,16),V3(3,-1.4,7),V3(3,-1.4,7),38),t=>lab('NOT PERFECT',1430,240,A('j5',"isn't")+.1,t,{size:58,...HB}));
shot(A('j5','and'),en(t=>({spin:t*.35,rel:-100}),V3(3.2,.3,1.5),V3(2.7,.2,1.0),V3(.7,.1,0),V3(.7,.15,0),38),t=>{const a=1080+260*sin(t*.9),b=430+120*cos(t*1.3);x.save();x.lineWidth=22;x.strokeStyle='#fff';x.beginPath();x.arc(a,b,130,0,7);x.stroke();x.lineWidth=10;x.strokeStyle=C.ink;x.beginPath();x.arc(a,b,144,0,7);x.stroke();x.lineCap='round';x.lineWidth=36;x.beginPath();x.moveTo(a+106,b+106);x.lineTo(a+190,b+190);x.stroke();x.restore();lab('TOUGHER INSPECTIONS',960,190,A('j5','tougher'),t,{size:52,...AB})});
{const h=A('j5','someday');shot(A('j5','but'),en(t=>({spin:.28*(t-h),rel:t<h?-.5:(t-h)*.1}),V3(4.2,.9,2.4),V3(2.9,.6,1.0),V3(.5,.1,0),V3(.75,.3,0),38),t=>lab('SOMEDAY, ONE WILL BREAK',960,190,h,t,{size:52,...HB}));}
// ----- 1 window
const wv=(o,p0,p1,q0,q1,f=40)=>gen(()=>win,o,p0,p1,q0,q1,f);
shot(Q('k1'),wv({},V3(-3.6,.3,1.6),V3(-3.0,.2,1.3),V3(0,0,0),V3(0,0,0),40));
shot(Q('k2'),wv({face:1},V3(-3.4,.5,2.4),V3(-3.0,.4,2.1),V3(-.2,-.2,0),V3(-.2,-.25,0),40));
{const h=A('k2','tiny');shot(A('k2','a')-.05,wv({frost:1},V3(-1.4,-.3,.5),V3(-.62,-.5,.16),V3(0,-.5,0),V3(0,-.54,0),34),t=>{const[a,b]=P2(V3(-.03,-.54,0),cam);x.save();x.lineWidth=9;x.strokeStyle=C.hot;x.beginPath();x.arc(a,b,(150+16*sin(t*6))*pop(h,t),0,7);x.stroke();x.restore()});}
const h3=A('k3','three'),xe=t=>ss(h3-.3,h3+1.4,t);
shot(Q('k3'),wv(t=>({ex:xe(t)}),V3(-2.6,1.0,4.2),V3(-.9,1.2,5.6),V3(0,0,0),V3(.25,0,0),40),t=>{if(t>h3+.8)[[-.84,'1'],[.52,'2'],[1.81,'3']].forEach(([X,n],i)=>{const[a,b]=P2(V3(X,.82,0),cam);num(n,a,b-60,pop(h3+.9+i*.2,t),40)})});
shot(A('k3','the',0)-.05,wv({ex:1,tint:[1,0,0]},V3(-2.6,.7,3.0),V3(-2.2,.6,2.8),V3(-.6,0,0),V3(-.5,0,0),40),t=>lab('JUST A SCRATCH COVER',1420,230,A('k3','scratch'),t,{size:50}));
{const h=A('k3','two');shot(A('k3','behind'),wv({ex:1,tint:[0,1,1]},V3(.6,1.0,4.8),V3(1.0,.9,4.4),V3(1.0,0,0),V3(1.1,0,0),40),t=>{pin(V3(.52,.78,0),'MIDDLE',pop(h,t),{...TB,size:44},-80);pin(V3(1.81,.78,0),'OUTSIDE',pop(h+.35,t),{...HB,size:44},-80)});}
{const h=A('k3','outside');shot(A('k3','and'),wv(t=>({ex:1,push:ss(h-.1,h+.6,t),on:2,tint:[0,0,1]}),V3(.2,.9,4.2),V3(.6,.8,3.8),V3(1.2,0,0),V3(1.25,0,0),40),t=>lab('DOES ALL THE WORK',960,190,A('k3','all'),t,{size:54,...HB}));}
{const h=A('k4','cabin');shot(Q('k4'),wv(t=>({ex:1,leak:ss(h-.3,h+.4,t)}),V3(-.6,-.1,2.4),V3(-.3,-.2,2.0),V3(.6,-.4,0),V3(.62,-.45,0),40),t=>lab('CABIN AIR SLIPS PAST',1380,200,h,t,{size:50,...TB}));}
{const h=A('k4','nothing');shot(A('k4','so')-.05,wv({ex:1,leak:1,push:1,on:2,tint:[0,.6,0]},V3(-.4,.9,4.6),V3(-.1,.8,4.2),V3(.8,0,0),V3(.85,0,0),40),t=>pin(V3(.52,.78,0),'CARRIES NOTHING',pop(h,t),{...AB,size:44},-80));}
shot(A('k4','it',1)-.05,wv({ex:1,tint:[0,1,0]},V3(-.5,.5,2.6),V3(.1,.3,2.2),V3(.55,0,0),V3(.55,0,0),40),t=>{lab('FRESH',1420,300,A('k4','fresh'),t,{size:62,...AB});lab('WAITING',1420,420,A('k4','waiting'),t,{size:62,...TB})});
{const h=A('k5','cracks');shot(Q('k5'),wv(t=>({ex:1,push:1,on:2,crack:1.3*ss(h-.15,h+.45,t),tint:[0,0,1]}),V3(3.6,.6,2.4),V3(3.2,.4,2.0),V3(1.6,0,0),V3(1.7,.05,0),40));}
{const h=A('k5','takes');shot(A('k5','the',1)-.05,wv(t=>({ex:1,push:1,on:1,crack:1.3,tint:[0,1,0]}),V3(-.8,1.1,4.6),V3(-.4,.9,4.2),V3(.6,0,0),V3(.6,0,0),40),t=>lab('BACKUP TAKES OVER',960,190,h,t,{size:56,...TB}));}
shot(A('k5',"it's")-.05,wv({ex:1,push:1.25,on:1,crack:1.3,tint:[0,1,0]},V3(-1.2,.5,2.8),V3(-1.0,.4,2.4),V3(.4,0,0),V3(.4,0,0),40),t=>lab('BUILT FOR THE WHOLE LOAD',960,190,A('k5','whole'),t,{size:52,...AB}));
shot(Q('k6'),wv({},V3(-.9,-.45,.4),V3(-3.4,.1,1.2),V3(0,-.5,0),V3(0,0,0),38),t=>lab('NOT A WEAKNESS',1420,260,A('k6','weakness'),t,{size:56,...AB}));
// ----- finale
shot(Q('m1'),skyAt(V3(18,10,28),V3(14,11,30),V3(0,0,3),V3(0,0,3),42),t=>spots.forEach(([n,v],i)=>{const[a,b]=P2(v,cam);num(n,a,b,pop(Q('m1')+.1+i*.09,t,.25))}));
const wi=[0,1,2,3,4,5].map(i=>A('m2','what',i)-.06),wt=(s,i)=>t=>lab(s,960,210,wi[i]+.15,t,{size:60,...HB});
shot(wi[0],lv({guy:1,panic:.5},bv(1.2,1.8,2.7),bv(1.0,1.75,2.4),bv(-.3,1.3,0),bv(-.3,1.35,0),42),wt('A CIGARETTE?',0));
{const h=A('m2','out');shot(wi[1],cv(t=>dk(t<h?1:0,{exit:t<h?0:1}),V3(6.6,1.7,0),V3(6.0,1.65,0),V3(-5,1.15,0),V3(-5,1.15,0),50),wt('LIGHTS OUT?',1));}
shot(wi[2],wh((t,u)=>({cutaway:true,hubOn:0,heat:ss(0,1.2,u),agit:4}),V3(1.8,2.3,5),V3(1.4,2.2,4.6),V3(0,1.5,0),V3(0,1.5,0),40),wt('HOT BRAKES?',2));
shot(wi[3],cv((t,u)=>({masks:max(0,u-.15)}),V3(5.6,1.5,.1),V3(5.0,1.5,.15),V3(-1,1.3,-.5),V3(-1,1.3,-.5),50),wt('NO AIR?',3));
shot(wi[4],en((t,u)=>({spin:.6*u,rel:u<.25?-.5:(u-.25)*.42,shake:.7}),V3(3.1,.5,1.2),V3(2.8,.5,1.0),V3(.7,.2,0),V3(.7,.25,0),38),wt('A BROKEN BLADE?',4));
shot(wi[5],wv((t,u)=>({ex:.8,push:1,on:2,crack:1.3*ss(.3,.9,u),tint:[0,0,1]}),V3(3.4,.6,2.6),V3(3.0,.5,2.2),V3(1.3,0,0),V3(1.4,0,0),40),wt('A CRACKED WINDOW?',5));
const ds=(p0,p1,q0,q1,f=42)=>gen(()=>des,undefined,p0,p1,q0,q1,f);
shot(Q('m3'),ds(V3(-4,3.4,6.6),V3(-1.5,3,6.4),V3(0,1.4,0),V3(0,1.4,0),42));
shot(A('m3','they'),ds(V3(3.4,2.4,4.4),V3(2.4,2.2,3.8),V3(0,1.6,0),V3(0,1.65,0),42));
{const h=A('m3','everything',1);shot(h-.05,(t,u,k)=>{const i=floor(u/.42)%4;if(i===0){lav.upd({t,fire:1});return go(lav,bv(1.4,1.3,2.0),bv(1.3,1.3,1.9),bv(.52,.65,.5),bv(.52,.65,.5),k,38)}if(i===1){nig.upd(t,{f:1,seed:3});return go(nig,V3(14,6,34),V3(12,6,33),V3(0,2,0),V3(0,2,0),k,46)}if(i===2){whe.upd({t,burst:.12+(u%.42)*.5});return go(whe,V3(2.8,2,6.6),V3(2.6,1.9,6.2),V3(0,1.4,0),V3(0,1.4,0),k,42)}eng.upd(t,{spin:u*.6,rel:.3+(u%.42)*.4,shake:1.5});return go(eng,V3(2.9,.5,1.1),V3(2.8,.5,1),V3(.7,.25,0),V3(.7,.25,0),k,38)});}
{const h=A('m3','and');shot(h-.05,ds(V3(0,2.2,4.4),V3(0,2.6,5.8),V3(0,1.6,0),V3(0,1.5,0),42),t=>lab('THEY GOT THERE FIRST',960,210,A('m3','got'),t,{size:58,...AB}));}
shot(Q('m4'),skyAt(V3(-26,4,18),V3(-14,6,28),V3(0,0,0),V3(1,0,0),40,{set:1}));
const LI=[['10','ASHTRAY'],['9','TRIANGLE'],['8','LIGHTS'],['7','TIRES'],['6','WINGS'],['5','OXYGEN CAN'],['4','LIGHTNING'],['3','DOOR'],['2','ENGINE'],['1','WINDOW HOLE']];
shot(Q('m5'),skyAt(V3(22,6,26),V3(16,7,29),V3(0,0,0),V3(0,0,0),42,{set:.8}),t=>{x.fillStyle=`rgba(8,18,32,${.55*ss(Q('m5'),Q('m5')+.3,t)})`;x.fillRect(0,0,W,H);big('WHICH ONE WAS NEW TO YOU?',190,84,{s:pop(Q('m5')+.05,t)});LI.forEach(([n,w],i)=>{const c=floor(i/5),y=290+(i%5)*118,X=c?1010:300,s=pop(Q('m5')+.2+i*.07,t,.25);if(s<=0)return;x.save();x.translate(X,y);x.scale(s,s);x.fillStyle='rgba(12,26,42,.92)';rr(0,-46,610,92,20);x.fill();x.fillStyle=C.hot;rr(0,-46,120,92,20);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';x.font='54px AB';x.fillText(n,60,3);x.textAlign='left';x.font='48px AB';x.fillText(w,150,3);x.restore()})});
{const h=A('m5','and');shot(h-.05,lv(t=>({open:eo(A('m5','ashtray')-.1,A('m5','ashtray')+.4,t)}),V3(1.9,1.65,1.1),V3(1.15,1.35,.72),V3(0,1.35,.3),V3(0,1.18,.3),40));}
const eT=A('m5','ashtray')+1.5;shot(eT,skyAt(V3(24,6,24),V3(10,8,31),V3(0,0,0),V3(0,0,2),42,{set:1}),t=>{lab('NEXT FLIGHT: FIND THE ASHTRAY',960,200,eT+.2,t,{size:58,...AB})});
S.sort((a,b)=>a[0]-b[0]);S.dur=api.dur;window.SHOTS=S.map(q=>q[0])}
const D3=1.7;
function draw(t){let i=S.findLastIndex(q=>t>=q[0]);if(i<0)i=0;const[a,f,o]=S[i],z=i+1<S.length?S[i+1][0]:S.dur,k=clamp((t-a)/(z-a));const c=CH.findLast(q=>t>=q[0]),dx=c?350*(1-ss(1.75,2.35,t-c[0])):0;const s=f(t,t-a,k);if(s===sky)sky.stick();if(dx>1)cam.setViewOffset(W,H,-dx,0,W,H);else if(cam.view&&cam.view.enabled)cam.clearViewOffset();cam.updateMatrixWorld(true);return{scene:s.scene,cam,overlay(){if(o)o(t,t-a,k);chapters(t,CH)}}}
function sound(){const A=at,Q=start,hits=[],beds=[];S.forEach(([t],i)=>{if(i>1)hits.push(['whoosh',t-.2,.16,(i%3-1)*.4])});CH.forEach(c=>{hits.push(['riser',c[0]-1.15,.35]);hits.push(['boom',c[0]+.02,.65]);hits.push(['hit',c[0]-.02,.3])});
const H1=(n,t,g=.5,p=0)=>hits.push([n,t,g,p]);H1('boom',.05,.6);H1('hit',at('a1','law')+.42,.35);H1('boom',at('a1','law')+.4,.5);H1('thud',at('a2','banned'),.9);for(let i=0;i<10;i++){H1('tick',at('a2','ten')-.3+i*.16,.5,(i%5-2)*.2);H1('tick',Q('m1')+.1+i*.09,.45,(i%5-2)*.2);H1('tick',Q('m5')+.2+i*.07,.4,(i%5-2)*.2)}
H1('hit',A('b2',"doesn't"),.5);H1('hit',A('b2','goes'),.6);beds.push(['sparks',A('b4','dry'),Q('b5'),.2]);H1('tick',Q('b5')+1.8,.7);H1('hit',A('b5','backup'),.4);
for(let i=0;i<4;i++)H1('tick',A('c2','four')+i*.28,.7);H1('hit',A('c3','stuck'),.5);H1('riser',A('c5','rope')-.2,.3);beds.push(['ocean',Q('c5'),Q('d1'),.45]);
H1('powerdown',Q('d1')+.9,.7);H1('powerdown',A('d3','failed'),1);H1('boom',A('d3','failed'),.6);beds.push(['sparks',A('d4','if'),Q('d5'),.12]);for(let i=0;i<11;i++)H1('tick',A('d5','show')+i*.95,.35);
for(let i=0;i<6;i++)H1('thud',A('e2','200')-.2+(i+.9)*2.4/7,.5,-.2);beds.push(['rumble',Q('e3'),Q('e4'),.55]);H1('riser',A('e4','explode')-1.2,.8);H1('boom',A('e4','explode'),1.2);H1('hit',A('e4','explode'),1);beds.push(['wind',A('e5','give'),Q('e5b'),.35]);beds.push(['sparks',A('e5b','because'),Q('e6'),.16]);
beds.push(['wind',Q('f2'),Q('f3'),.4]);beds.push(['rumble',A('f3','pull'),Q('f5'),.4]);H1('riser',A('f3','hold')-1.3,.6);for(let i=0;i<3;i++)H1('beep',A('f3','hold')+.1+i*.55,.5);H1('boom',A('f4','25'),.7);H1('hit',A('f5','held'),.7);
for(let i=0;i<6;i++)H1('tick',A('g2','drop')-.1+i*.09,.7,(i%3-1)*.5);H1('hit',A('g4','sets'),.9);beds.push(['sparks',A('g4','sets'),A('g4','the',0)+1.5,.12]);beds.push(['wind',A('g4','the',0),Q('g7'),.16]);H1('boom',A('g4','250'),.6);beds.push(['wind',Q('g7'),Q('h0'),.55]);H1('boom',A('h0','five'),.7);H1('hit',A('h0','from'),.5);
beds.push(['rain',Q('h1'),Q('h4'),.5]);for(const[q,g]of[[Q('h1')+.12,.9],[A('h2','dodging')+.25,.9],[A('h2','hit'),1.2],[A('h2','charged'),1.1],[A('h3','200000'),.9],[A('h3','it'),.7],[A('h3','jumps'),1]]){H1('boom',q,g);H1('hit',q,g*.8)}beds.push(['sparks',Q('h3'),Q('h5'),.1]);H1('thud',A('h5','layer'),.8);
beds.push(['wind',Q('i2'),Q('i4'),.3]);for(let i=0;i<4;i++)H1('thud',A('i2','tries')+i*.55,.5);for(let i=0;i<6;i++)H1('thud',Q('i4')+.1+(i+1)/6.1*(A('i4','24000')+1-Q('i4')),.9,(i%2-.5)*.5);H1('boom',A('i5','tighter'),.6);H1('thud',A('i5b','more'),.6);H1('thud',A('i6','one'),.7);
beds.push(['rumble',Q('j1'),A('j2','if'),.5]);H1('riser',A('j2','loose')-1.2,.5);H1('boom',A('j2','loose')+1.8,.9);beds.push(['rumble',Q('j3'),A('j3','let'),.7]);beds.push(['hum',Q('j3'),A('j3','let'),.3]);H1('riser',A('j3','go')-1.25,.9);H1('hit',A('j3','go'),.8);H1('boom',A('j3','go')+.95,1.1);H1('hit',Q('j4')+.5,1);H1('boom',Q('j4')+.5,.9);beds.push(['rumble',A('j4','and',0),A('j4','no'),.8]);for(let i=0;i<9;i++)H1('thud',A('j4','and',0)+i*.62,.4,(i%2-.5)*.6);H1('boom',A('j5','someday')+2.9,.7);
H1('tick',A('k2','tiny'),.8);for(let i=0;i<3;i++)H1('thud',A('k3','three')+.9+i*.2,.6,(i-1)*.4);beds.push(['wind',Q('k4'),A('k4','so'),.4]);for(let i=0;i<5;i++)H1('hit',A('k5','cracks')-.1+i*.11,.8,(i%3-1)*.3);H1('boom',A('k5','takes'),.7);
[0,1,2,3,4,5].forEach(i=>H1('hit',A('m2','what',i)-.05,.45));H1('powerdown',A('m2','out'),.8);H1('riser',A('m3','everything',1)-1.2,.6);H1('boom',A('m3','and'),.9);H1('hit',A('m5','ashtray'),.7);H1('boom',A('m5','ashtray')+1.5,.6);
return{hits,beds,music:.42,beat:.27,sections:[[0,0,0],[Q('b1'),2,1],[Q('c1'),0,2,A('c4','some')],[Q('d1'),-3,3],[Q('e1'),1,0],[Q('f1'),3,2,A('f4','that\'s')],[Q('g1'),-2,1],[Q('h0'),0,0,Q('h0')],[Q('h1'),-4,3],[Q('i1'),1,2],[Q('j1'),-1,0],[A('j2','loose')-.3,0,-1],[Q('j3'),-1,0],[A('j3','let'),0,-1],[A('j4','and',0),-1,3],[Q('k1'),2,1,A('k5','takes')],[Q('m1'),0,0],[Q('m3'),0,2,A('m3','and')],[Q('m4'),3,1,Q('m4')]]}}
run({setup,draw,sound});
