// Mars Climate Orbiter: lost over pounds and newtons. Space world: real-scale altitudes over Mars (1 mile = 0.2 units).
import {THREE,W,H,V3,C,clamp,lerp,ss,eo,pop,rng,mat,orb,look,camera,stage,box,ground,beam,arrow,glowSprite,x,P2,rr,big,tag,run} from '/kit/lib.js';
const R=421,MI=.2,VO=175;
let K,cam,S,O,mars={},stars,D,DS,G,Q,tmp=new THREE.Matrix4();
const canvasTex=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{g:c.getContext('2d'),t,w,h}};
// ---------- spacecraft: one solar wing on one side only, like the real one
function orbiter(){const g=new THREE.Group(),foil=mat('#e6bf78',{metalness:.35,roughness:.45}),wh=mat('#f4f5f3'),pv=mat('#234a72',{metalness:.3,roughness:.35}),dk=mat('#4b5a66',{metalness:.4});
 g.add(box(2.1,1.7,1.7,foil),box(1.5,.8,1.4,wh,0,1.2,0),box(2.2,.12,1.8,wh,0,.82,0),box(2.2,.12,1.8,wh,0,-.86,0));
 const en=new THREE.Mesh(new THREE.CylinderGeometry(.25,.62,.9,20,1,true),dk);en.material.side=THREE.DoubleSide;en.position.set(0,-1.35,0);g.add(en);
 g.add(box(.14,.14,1.2,dk,0,.2,1.3));for(let i=0;i<3;i++){const z=2.65+i*1.78;g.add(box(2.3,.07,1.66,pv,0,.2,z));for(let k=0;k<4;k++)g.add(box(2.32,.085,.035,wh,0,.2,z-.62+k*.41));for(let k=0;k<3;k++)g.add(box(.035,.085,1.66,wh,-.58+k*.58,.2,z));g.add(box(2.36,.1,.07,wh,0,.2,z-.84),box(2.36,.1,.07,wh,0,.2,z+.84))}
 const pts=[...Array(12)].map((_,i)=>new THREE.Vector2(i/11*.95,Math.pow(i/11,2)*.36)),di=new THREE.Mesh(new THREE.LatheGeometry(pts,36),mat('#ffffff',{side:THREE.DoubleSide}));di.position.set(-.1,1.9,-.9);di.rotation.set(-.9,0,.25);g.add(di,beam(V3(-.1,1.5,-.6),V3(-.1,2,-.95),.12,dk));
 for(const a of[-1,1])for(const b of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(.16,.34,12),dk);c.position.set(a*1.0,-.55,b*.95);c.rotation.x=b*-Math.PI/2;g.add(c)}
 g.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});g.mats=[foil,wh,pv,dk];return g}
function heat(o,k){o.mats.forEach(m=>{m.emissive.set('#ff4a12');m.emissiveIntensity=k})}
// ---------- Mars: craters as real geometry
function craterField(n,seed,span,r0,r1){const r=rng(seed);return[...Array(n)].map(()=>[(r()-.5)*span,(r()-.5)*span,r0+Math.pow(r(),2.6)*(r1-r0)])}
const crater=(d,q)=>{if(d>1.55*q)return 0;const u=d/q;return u<1?(-.2+.3*Math.pow(u,3.2))*q*.8:.1*q*.8*Math.exp(-Math.pow((u-1)/.22,2))};
function buildMars(scene){const N=300,sp=560,g=new THREE.PlaneGeometry(sp,sp,N,N);g.rotateX(-Math.PI/2);const p=g.attributes.position,cr=craterField(430,11,sp,1.6,21),col=new Float32Array(p.count*3),a=new THREE.Color('#c98a6b'),b=new THREE.Color('#e9c3a6'),c=new THREE.Color();
 const bins={};cr.forEach(q=>{for(let i=Math.floor((q[0]-q[2]*1.6)/20);i<=Math.floor((q[0]+q[2]*1.6)/20);i++)for(let j=Math.floor((q[1]-q[2]*1.6)/20);j<=Math.floor((q[1]+q[2]*1.6)/20);j++)(bins[i+','+j]??=[]).push(q)});
 for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i);let h=Math.sin(X*.045+Z*.02)*.5+Math.sin(Z*.07-X*.03)*.35;for(const q of bins[Math.floor(X/20)+','+Math.floor(Z/20)]||[])h+=crater(Math.hypot(X-q[0],Z-q[1]),q[2])*.62;
  p.setY(i,Math.sqrt(Math.max(R*R-X*X-Z*Z,0))-R+h);c.copy(a).lerp(b,clamp(.5+h*.22+Math.sin(X*.021+1)*Math.sin(Z*.017)*.35));col.set([c.r,c.g,c.b],i*3)}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const cap=new THREE.Mesh(g,mat('#ffffff',{vertexColors:true,roughness:1}));cap.receiveShadow=false;scene.add(cap);
 // whole globe for far shots
 const s=new THREE.SphereGeometry(1,220,150),q=s.attributes.position,r=rng(5),cs=[...Array(260)].map(()=>[V3(r()-.5,r()-.5,r()-.5).normalize(),.02+Math.pow(r(),3)*.16]),c2=new Float32Array(q.count*3),v=V3();
 for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i).normalize();let h=0;for(const k of cs){const d=v.distanceTo(k[0]);if(d<k[1]*1.55)h+=crater(d,k[1])*.35}const w=clamp(.5+h*14+Math.sin(v.x*5+2)*Math.sin(v.y*4)*.3+(Math.abs(v.y)>.93?1:0));c.copy(a).lerp(b,w);if(v.y>.955)c.set('#f5f3ef');c2.set([c.r,c.g,c.b],i*3);v.multiplyScalar(1+h);q.setXYZ(i,v.x,v.y,v.z)}
 s.setAttribute('color',new THREE.BufferAttribute(c2,3));s.computeVertexNormals();const globe=new THREE.Mesh(s,mat('#ffffff',{vertexColors:true,roughness:1}));scene.add(globe);
 // air glow: exact distance of the view ray from the planet
 const air=new THREE.Mesh(new THREE.SphereGeometry(1,96,64),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{r:{value:R},c:{value:V3(0,-R,0)},f:{value:5},g:{value:.9}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:'varying vec3 w;uniform float r,f,g;uniform vec3 c;void main(){vec3 d=normalize(w-cameraPosition);vec3 o=c-cameraPosition;float k=dot(o,d);float m=length(o-d*max(k,0.));float a=exp(-max(m-r,0.)/f)*g;gl_FragColor=vec4(vec3(1.,.62,.4)*a,a);}'}));air.scale.setScalar(R+40);air.position.y=-R;scene.add(air);
 return{cap,globe,air}}
function setMars(mode,pos,r){mars.cap.visible=mode==='cap';mars.globe.visible=mode==='globe';mars.air.visible=mode!=='';const c=mode==='cap'?V3(0,-R,0):pos,q=mode==='cap'?R:r;if(mode!=='cap'){mars.globe.position.copy(c||V3());mars.globe.scale.setScalar(q||1)}const u=mars.air.material.uniforms;u.r.value=q||1;u.c.value.copy(c||V3());u.f.value=mode==='cap'?4.5:(q||1)*.035;mars.air.scale.setScalar((q||1)*(mode==='cap'?1.1:1.35));mars.air.position.copy(c||V3())}
const alt=(mi,a)=>V3((R+mi*MI)*Math.sin(a),(R+mi*MI)*Math.cos(a)-R,0);
const arc=(mi,a0,a1,th,m)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(40)].map((_,i)=>alt(mi,lerp(a0,a1,i/39)))),80,th,6),m);
const glowM=c=>new THREE.MeshBasicMaterial({color:c,fog:false});
// ---------- streaks of hot air
function streaks(scene,n=120){const r=rng(31),m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#ffb27a',transparent:true,opacity:.8,blending:THREE.AdditiveBlending}),n);m.frustumCulled=false;scene.add(m);const s=[...Array(n)].map(()=>[r(),r(),r(),r()]);
 return(t,o,on)=>{m.visible=on;if(!on)return;s.forEach((q,i)=>{const L=46,u=L/2-((q[0]*L+t*70*(.7+q[1]*.6))%L),a=q[2]*6.28,d=1.6+q[3]*q[3]*13;tmp.makeScale(3.5+q[1]*4,.05,.05);tmp.setPosition(o.x+u,o.y+Math.sin(a)*d,o.z+Math.cos(a)*d);m.setMatrixAt(i,tmp)});m.instanceMatrix.needsUpdate=true}}
let fire,flame=[],puffs=[],teal,hot,lines={},transfer,sunB,earthB,marsB,ringE,ringM,dot;
function crt(){const g=new THREE.Group(),b=mat('#e9ebe8'),T=canvasTex(1024,768);g.add(box(8.4,6.8,1.2,b,0,4.6,0),box(7,5.6,3.2,b,0,4.5,-1.9),box(3,1,3,b,0,.8,-.6),box(5,.4,4.2,b,0,.2,-.6),box(7.4,.35,2.4,b,0,.2,3.6));
 for(let i=0;i<4;i++)for(let j=0;j<13;j++)g.add(box(.42,.16,.4,mat('#c8d0d3'),-3.1+j*.52,.42,2.85+i*.5));const s=new THREE.Mesh(new THREE.PlaneGeometry(7.2,5.4),new THREE.MeshBasicMaterial({map:T.t}));s.position.set(0,4.7,.62);g.add(s);return{g,T}}
function screen(T,f){const g=T.g;g.fillStyle='#0c1a2a';g.fillRect(0,0,T.w,T.h);g.textAlign='center';f(g);T.t.needsUpdate=true}
const txt=(g,s,X,Y,sz,c='#fff',f='AB')=>{g.font=`${f==='DM'?'800 ':''}${sz}px ${f}`;g.fillStyle=c;g.fillText(s,X,Y)};
async function setup(api){
 const a=api.at,s=api.start;K={b:s('b'),c:s('c'),c2:a('c','so')-.08,d:s('d'),pounds:a('d','pounds'),and:a('d','and'),metric:a('d','metric'),e:s('e'),n45:a('e','45'),f:s('f'),f2:a('f','one')-.1,some:a('f','some'),f3:a('f','but')-.08,off:a('f','official'),g:s('g'),n140:a('g','140'),n50:a('g','50'),surv:a('g',"couldn't"),h:s('h'),n35:a('h','35'),h2:a('h','the')-.12,cut:a('h','cut'),n49:a('h','49'),back:a('h','back'),i:s('i'),last:a('i','last'),higher:a('i','higher'),talked:a('i','talked'),nev:a('i','never'),j:s('j'),m125:a('j','125'),gone:a('j','gone'),none:a('j','none'),k:s('k'),met:a('k','metric'),imp:a('k','imperial'),wrong:a('a','wrong'),felt:a('a','felt'),units:a('a','units'),y:a('b','1999'),nine:a('b','9'),end:api.dur};
 cam=camera(40,.6,4000);cam.setViewOffset(W,H,0,VO,W,H);
 S=stage({bg:'#060d17',span:14,hemi:.5,sun:3.4,sunPos:[-40,46,40]});
 {const r=rng(77),g=new THREE.BufferGeometry(),p=[],c=[];for(let i=0;i<1500;i++){const v=V3(r()-.5,r()-.5,r()-.5).normalize().multiplyScalar(2200);p.push(v.x,v.y,v.z);const k=.35+r()*.65;c.push(k,k,k)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));stars=new THREE.Points(g,new THREE.PointsMaterial({size:3.2,sizeAttenuation:false,vertexColors:true}));S.scene.add(stars)}
 mars=buildMars(S.scene);O=orbiter();S.scene.add(O);fire=streaks(S.scene);
 for(let i=0;i<7;i++){const q=glowSprite(S.scene);flame.push(q)}
 for(let i=0;i<26;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:'#d9f3f6',transparent:true,opacity:.5,depthWrite:false}));p.visible=false;S.scene.add(p);puffs.push(p)}
 teal=arrow(S.scene,C.wind);hot=arrow(S.scene,C.hot);
 lines.plan=arc(140,-.4,.4,.34,glowM('#19b8c8'));lines.lim=arc(50,-.4,.4,.3,glowM(C.glow));lines.real=arc(35,-.4,.4,.34,glowM(C.hot));Object.values(lines).forEach(l=>S.scene.add(l));
 // solar system model
 sunB=new THREE.Mesh(new THREE.SphereGeometry(3.2,40,28),glowM('#ffd27a'));earthB=new THREE.Mesh(new THREE.SphereGeometry(1.5,40,28),mat('#8fd0da',{emissive:'#0b8f9c',emissiveIntensity:.35}));marsB=new THREE.Mesh(new THREE.SphereGeometry(1.2,40,28),mat('#e2a07d',{emissive:'#c9562c',emissiveIntensity:.3}));
 ringE=new THREE.Mesh(new THREE.TorusGeometry(17,.09,8,160),glowM('#3f6f80'));ringM=new THREE.Mesh(new THREE.TorusGeometry(26,.09,8,200),glowM('#8a5a48'));ringE.rotation.x=ringM.rotation.x=Math.PI/2;
 const pts=[...Array(61)].map((_,i)=>{const u=i/60*Math.PI,aa=21.5,e=4.5/21.5,rd=aa*(1-e*e)/(1+e*Math.cos(u));return V3(-Math.cos(u)*rd,0,Math.sin(u)*rd)});transfer=new THREE.CatmullRomCurve3(pts);dot=[...Array(90)].map((_,i)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.24,10,8),glowM(C.hot));d.position.copy(transfer.getPointAt(i/89));return d});
 G=new THREE.Group();G.add(sunB,earthB,marsB,ringE,ringM,...dot);S.scene.add(G);
 // fork paths for the last chance
 lines.up=[];const up=new THREE.CatmullRomCurve3([V3(-46,34,10),V3(-26,27,5),V3(-4,27,0),V3(20,29,-3),V3(46,31,-8)]),dn=new THREE.CatmullRomCurve3([V3(-46,34,10),V3(-26,24,5),V3(-4,13,0),V3(20,7.2,-3),V3(46,6,-8)]);
 for(let i=0;i<34;i++){const p=up.getPointAt(.2+i/33*.8),q=up.getPointAt(Math.min(1,.2+i/33*.8+.012)),b=beam(p,q,.55,glowM('#19b8c8'));S.scene.add(b);lines.up.push(b)}lines.dn=new THREE.Mesh(new THREE.TubeGeometry(dn,90,.3,6),glowM(C.hot));S.scene.add(lines.dn);lines.dnC=dn;
 // ---------- desks
 D=stage({bg:'#dfe7ea',fog:[60,150],span:24,sunPos:[-18,34,24]});D.scene.add(ground(300,'#d5dcde'));D.l=crt();D.r=crt();D.l.g.position.x=-7.2;D.r.g.position.x=7.2;D.l.g.rotation.y=.12;D.r.g.rotation.y=-.12;D.scene.add(D.l.g,D.r.g);
 D.deskL=box(13.2,.6,10,mat('#ffffff'),-7.2,-.3,.6);D.deskR=box(13.2,.6,10,mat('#ffffff'),7.2,-.3,.6);D.scene.add(D.deskL,D.deskR);for(const X of[-13,-1.4,1.4,13])for(const Z of[-3.6,4.8])D.scene.add(box(.5,8,.5,mat('#c9d1d4'),X,-4.4,Z));D.scene.children.find(q=>q.geometry?.type==='PlaneGeometry').position.y=-8.4;
 {const T=canvasTex(512,512);T.g.fillStyle='#fff';T.g.fillRect(0,0,512,512);T.g.textAlign='center';txt(T.g,'PUSH',256,170,80,'#5d6c78');txt(T.g,'25',256,390,230,C.ink);T.t.needsUpdate=true;D.card=new THREE.Mesh(new THREE.BoxGeometry(3.4,3.4,.25),[...Array(6)].map((_,i)=>i===4?new THREE.MeshStandardMaterial({map:T.t,roughness:.8}):mat('#ffffff')));D.card.castShadow=true;D.scene.add(D.card)}
 // memo and tray
 Q=stage({bg:'#c7d3d8',span:15,sunPos:[-14,26,10]});Q.scene.add(ground(200,'#b7c5cb'));
 const paper=(f,w=8.5,h=11)=>{const T=canvasTex(1020,1320);T.g.fillStyle='#fff';T.g.fillRect(0,0,1020,1320);f(T.g);T.t.needsUpdate=true;const m=new THREE.Mesh(new THREE.BoxGeometry(w,.06,h),[...Array(6)].map((_,i)=>i===2?new THREE.MeshStandardMaterial({map:T.t,roughness:.9}):mat('#f4f4f0')));m.castShadow=m.receiveShadow=true;return m};
 const bars=(g,y,n,r)=>{for(let i=0;i<n;i++){g.fillStyle='#c9d1d6';g.fillRect(100,y+i*58,(i===n-1?.55:.78+r()*.2)*820,22)}};
 Q.memo=paper(g=>{const r=rng(3);g.textAlign='left';txt(g,'MEMO',100,190,130,C.ink);g.fillStyle=C.ink;g.fillRect(100,230,820,10);bars(g,300,5,r);g.fillStyle='#ffe3a1';g.fillRect(80,640,870,230);txt(g,'“some vague',110,745,104,C.ink);txt(g,'uneasiness”',110,845,104,C.ink);bars(g,950,5,r)});Q.scene.add(Q.memo);
 Q.stack=[];for(let i=0;i<4;i++){const r=rng(9+i),m=paper(g=>{g.textAlign='left';bars(g,150,18,r)});m.position.set(-.5+i*.3,.05+i*.07,-.4+i*.2);m.rotation.y=-.25+i*.13;Q.scene.add(m);Q.stack.push(m)}
 Q.tray=new THREE.Group();{const m=mat('#ffffff'),h=2.2;Q.tray.add(box(10.4,.3,13,m,0,.15,0),box(.35,h,13,m,-5.2,h/2,0),box(.35,h,13,m,5.2,h/2,0),box(10.4,h,.35,m,0,h/2,-6.5),box(10.4,h*.75,.35,m,0,h*.37,6.5));const T=canvasTex(1024,200);T.g.fillStyle=C.hot;T.g.fillRect(0,0,1024,200);T.g.textAlign='center';txt(T.g,'OFFICIAL REPORTS',512,140,100,'#fff');T.t.needsUpdate=true;const l=new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.55),new THREE.MeshStandardMaterial({map:T.t}));l.position.set(0,.88,6.7);Q.tray.add(l)}Q.scene.add(Q.tray);
 // ---------- dish at night
 DS=stage({bg:'#0b1828',fog:[70,220],span:34,hemi:.75,sun:1.5,sunPos:[30,50,30]});DS.scene.add(ground(500,'#5f7280'));DS.st=stars.clone();DS.scene.add(DS.st);
 {const w=mat('#eef1f0'),pts=[...Array(24)].map((_,i)=>new THREE.Vector2(i/23*13,Math.pow(i/23,2)*4.2)),m=new THREE.Mesh(new THREE.LatheGeometry(pts,72),mat('#f3f5f4',{side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;const g=new THREE.Group();g.add(m);for(let i=0;i<16;i++){const a=i/16*6.283;for(let k=0;k<3;k++){const q=u=>V3(Math.cos(a)*13*u,Math.pow(u,2)*4.2-.18,Math.sin(a)*13*u);g.add(beam(q(.2+k*.26),q(.46+k*.26),.22,mat('#b9c5cb')))}}
  for(let i=0;i<4;i++){const a=i/4*6.283+.78;g.add(beam(V3(Math.cos(a)*9,2,Math.sin(a)*9),V3(0,10.5,0),.28,w))}g.add(box(1.8,1.6,1.8,w,0,10.8,0));g.position.set(0,17,0);g.rotation.set(.35,0,-.62);DS.dish=g;DS.scene.add(g);
  for(const a of[-1,1])DS.scene.add(beam(V3(a*7,0,5),V3(0,16.5,0),1.2,w),beam(V3(a*7,0,-6),V3(0,16.5,0),1.2,w));DS.scene.add(box(12,3,9,w,0,1.5,0),box(9,4,6,w,-17,2,-14),box(6,2.6,5,w,17,1.3,-18))}
 DS.rings=[...Array(9)].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.05,8,60),new THREE.MeshBasicMaterial({color:'#35d0df',transparent:true}));DS.scene.add(m);return m});
 // ---------- checks: a belt with gates
 {const c=stage({bg:'#c9d6dc',fog:[45,120],span:26,sunPos:[30,30,20]});c.scene.add(ground(300,'#ced7d9'));c.scene.add(box(7,1.2,150,mat('#eef0ef'),0,2.2,-40));c.roll=[];for(let i=0;i<40;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,6.2,16),mat('#93a2ac',{metalness:.3}));r.rotation.z=Math.PI/2;r.position.set(0,2.9,14-i*1.9);r.castShadow=true;c.scene.add(r)}
  c.gates=[];for(let i=0;i<4;i++){const z=-1-i*12,m=mat('#ffffff'),l=new THREE.MeshStandardMaterial({color:'#cfd8db',emissive:'#0b8f9c',emissiveIntensity:0});c.scene.add(box(1.5,12,2,m,-5,6,z),box(1.5,12,2,m,5,6,z),box(11.5,3,2.2,m,0,12,z));const T=canvasTex(700,170);const p=new THREE.Mesh(new THREE.PlaneGeometry(9.4,2.28),new THREE.MeshBasicMaterial({map:T.t}));p.position.set(1.1,15.6,z);p.rotation.y=Math.PI/2;c.scene.add(p,box(1.9,3,10.2,mat('#ffffff'),0,15.6,z),box(.8,1.4,.8,mat('#ffffff'),0,13.8,z));c.gates.push({z,T,l})}
  const T=canvasTex(512,512);T.g.fillStyle=C.hot;T.g.fillRect(0,0,512,512);T.g.textAlign='center';txt(T.g,'WRONG',256,230,112,'#fff');txt(T.g,'UNIT',256,360,130,'#fff');T.t.needsUpdate=true;const fm=new THREE.MeshStandardMaterial({map:T.t,roughness:.7});c.cube=new THREE.Mesh(new THREE.BoxGeometry(4.6,4.6,4.6),[fm,fm,mat(C.hot),fm,fm,fm]);c.cube.castShadow=true;c.scene.add(c.cube);G.c=c}
 // ---------- ruler with two sides
 {const c=stage({bg:'#0d2233',span:30,hemi:1.1,sun:2.6,sunPos:[-22,30,34]}),T=canvasTex(4096,768),g=T.g;g.fillStyle='#f6f3ea';g.fillRect(0,0,4096,768);g.fillStyle='#0b8f9c';g.fillRect(0,0,4096,14);g.fillStyle=C.hot;g.fillRect(0,754,4096,14);const px=4096/30;g.textAlign='center';
  for(let i=0;i<=300;i++){const X=i*px/10,L=i%10?i%5?52:86:130;g.fillStyle='#0b6f7a';g.fillRect(X-3,14,6,L);if(i%10===0&&i&&i<300)txt(g,String(i/10),X,232,96,'#0b6f7a')}for(let i=0;i<=11.8*8;i++){const X=i*px*2.54/8,L=i%8?i%4?60:96:140;g.fillStyle='#c93a0e';g.fillRect(X-3,754-L,6,L);if(i%8===0&&i)txt(g,String(i/8),X,592,120,'#c93a0e')}
  T.t.needsUpdate=true;const e=mat('#e8e2d2');c.r=new THREE.Mesh(new THREE.BoxGeometry(60,.8,11.25),[e,e,new THREE.MeshStandardMaterial({map:T.t,roughness:.6}),e,e,e]);c.r.castShadow=c.r.receiveShadow=true;c.scene.add(c.r);const st=stars.clone();c.scene.add(st);c.o=orbiter();c.o.scale.setScalar(1.25);c.scene.add(c.o);Q.c=c}
}
function base(){O.visible=true;O.position.set(0,9,0);O.rotation.set(0,0,0);O.scale.setScalar(1);heat(O,0);fire(0,V3(),false);flame.forEach(f=>f.visible=false);puffs.forEach(p=>p.visible=false);teal.visible=hot.visible=false;for(const k of['plan','lim','real','dn'])lines[k].visible=false;lines.up.forEach(b=>b.visible=false);G.visible=false;setMars('cap');stars.visible=true;S.sun.position.set(-40,60,40);S.sun.target.position.set(0,9,0);S.hemi.intensity=.5}
function burn(t,o,k){flame.forEach((f,i)=>{f.visible=k>0;const fl=.8+.2*Math.sin(t*37+i*2.1)*Math.sin(t*23+i);f.material.opacity=i<2?.62:.34;f.position.set(o.x+1.5-i*1.7,o.y-.75+Math.sin(t*19+i)*.12,o.z+(i%2?1.4:-.1));f.scale.set((6.6-i*.4)*fl*k,(4.2-i*.35)*fl*k,1)})}
function puff(t,t0,p,dir,n){for(let i=0;i<5;i++){const m=puffs[n*5+i],u=(t-t0-i*.035)/.75;if(u<=0||u>=1)continue;m.visible=true;const d=.3+eo(0,1,u)*3.2;m.position.set(p.x+dir[0]*d,p.y+dir[1]*d,p.z+dir[2]*d);m.scale.setScalar(.14+u*.75);m.material.opacity=.55*(1-u)}}
function draw(t){base();let sc=S.scene,ov=()=>{};const U=(a,b)=>clamp((t-a)/(b-a));
 if(t<K.b){ // dive into the air of Mars
  const u=U(0,K.b),sh=.05+.05*Math.sin(t*3);O.position.set(Math.sin(t*41)*sh,8.6-u*1.4+Math.sin(t*53)*sh,0);O.rotation.set(-.42+Math.sin(t*31)*.03,.25,-.2+Math.sin(t*2.2)*.14-u*.25);heat(O,.16+.06*Math.sin(t*21)+u*.2);fire(t,O.position,true);burn(t,O.position,.62+.2*ss(0,1.2,t));
  const z=ss(K.felt-.4,K.felt+.5,t);look(cam,V3(lerp(-10,8.5,ss(0,1,u)),lerp(10.6,9.2,u),lerp(17,15.5,u)),V3(lerp(1.6,.2,u),O.position.y+.35,.9),lerp(47,42,u));S.sun.position.set(-60,O.position.y+17,38);S.hemi.intensity=.35;
  ov=()=>{const q=ss(K.felt-.3,K.felt-.1,t);tag('KILLED BY A UNIT',540,330,{bg:C.hot,size:62,s:1-q});tag('SOMETHING FELT WRONG',540,330,{bg:'#fff',c:C.ink,size:58,s:pop(K.felt-.1,t,.25)})};
 }else if(t<K.c){ // the trip
  setMars('');O.visible=false;G.visible=true;const u=U(K.b,K.c),p=ss(.05,.97,u);const e=transfer.getPointAt(0);const th=p*4.7+3.3;earthB.position.set(Math.cos(Math.PI-p*4.55)*17,0,Math.sin(Math.PI-p*4.55)*17);const me=transfer.getPointAt(1),ma=Math.atan2(me.z,me.x)+(1-p)*2.36;marsB.position.set(Math.cos(ma)*26,0,Math.sin(ma)*26);
  dot.forEach((d,i)=>d.visible=i/89<=p);const h=transfer.getPointAt(p);O.visible=true;O.position.copy(h);O.scale.setScalar(1.15);O.rotation.set(.5,t*.5,.2);const g=flame[0];g.visible=true;g.position.set(0,0,0);g.material.opacity=.8;g.scale.setScalar(15+Math.sin(t*4)*.6);S.hemi.intensity=1.6;S.sun.position.set(0,40,10);
  look(cam,orb(lerp(-.22,.24,u),lerp(106,98,u),lerp(92,76,u)),V3(0,0,1),44);
  ov=()=>{big('1999',430,250,{s:pop(K.y-.05,t,.3)*(1-ss(K.nine-.35,K.nine-.1,t))});big(`${Math.max(1,Math.min(9,Math.ceil(p*9)))} MONTHS`,400,150,{s:pop(K.nine-.1,t,.25)});const q=pop(K.b+.5,t,.3);const[a,b]=P2(earthB.position,cam),[c,d]=P2(marsB.position,cam);tag('EARTH',clamp(a,120,850),b+58,{bg:C.wind,size:34,s:q});tag('MARS',clamp(c,120,930),d+(t>K.nine-.4?92:58),{bg:'#a8492a',size:34,s:q})};
 }else if(t<K.c2){ // little puffs
  setMars('');const u=U(K.c,K.c2);const T0=[K.c+.55,K.c+1.45,K.c+2.35,K.c+2.95,K.c+3.6];let ry=.35,off=0;T0.forEach((q,i)=>{ry+=ss(q,q+.8,t)*(i%2?-.16:.16);off+=ss(q,q+1,t)*.22});O.position.set(0,off,0);O.rotation.set(-.35,ry+t*.03,.12+Math.sin(t*.9)*.05);O.updateMatrixWorld();
  T0.forEach((q,i)=>{const s=i%2?1:-1,p=O.localToWorld(V3(i%2?1:-1,-.55,s*1.1)),d=V3(0,-.15,s).transformDirection(O.matrixWorld);puff(t,q,p,[d.x,d.y,d.z],i)});S.sun.position.set(-20,36,48);S.hemi.intensity=1.1;
  look(cam,orb(lerp(-.75,.3,u),lerp(17.5,20,u),lerp(7.2,5,u)),V3(.5,1.3,1.9),42);ov=()=>tag('TINY PUSHES',540,330,{bg:C.wind,s:pop(K.c+.6,t,.3),size:60});
 }else if(t<K.e){ // two computers, one number
  sc=D.scene;const u=U(K.c2,K.e),mv=ss(K.and-.35,K.and+.75,t),n=Math.min(25,Math.floor(ss(K.c2,K.d+.6,t)*25));
  screen(D.l.T,g=>{txt(g,'TOTAL PUSH',512,170,84,'#8fd0da');txt(g,String(n),512,480,300);const k=ss(K.pounds-.15,K.pounds+.1,t);if(k)txt(g,'POUNDS',512,680,130*k+1,C.glow)});
  const rd=ss(K.metric-.2,K.metric+.05,t);screen(D.r.T,g=>{txt(g,'TOTAL PUSH',512,170,84,'#8fd0da');if(t>K.and+.6)txt(g,'25',512,480,300);if(rd)txt(g,'METRIC',512,680,130*rd+1,C.hot)});
  const c=ss(K.and-.1,K.and+.8,t);D.card.visible=c>0&&c<1;D.card.position.set(lerp(-7,7,c),5+Math.sin(c*Math.PI)*3.2,lerp(1.4,1.4,c)+Math.sin(c*Math.PI)*2);D.card.rotation.set(0,Math.sin(c*Math.PI)*-.3,(c-.5)*-.3);
  look(cam,V3(lerp(-10,9.5,mv)+Math.sin(u*3)*.8,lerp(8.5,7.2,u),lerp(20.5,19.5,mv)-u),V3(lerp(-7,7,mv),4.2,0),42);
  ov=()=>{if(t<K.pounds-.15)tag(t<K.d?'COMPUTERS ON EARTH':'TEAM ONE',540,330,{s:t<K.d?pop(K.c2,t,.25):pop(K.d,t,.25),size:58});else if(mv<.6)tag('SENT IN POUNDS',540,330,{bg:C.glow,c:C.ink,s:pop(K.pounds-.15,t,.25)*(1-ss(.35,.6,mv)),size:58});else tag('READ AS METRIC',540,330,{bg:C.hot,s:pop(K.metric-.25,t,.25),size:58})};
 }else if(t<K.f){ // 4.45 times
  setMars('');const u=U(K.e,K.f),gk=eo(K.n45-.1,K.n45+.5,t);O.position.set(lerp(0,1.8,gk),gk*1.6,0);O.rotation.set(-.25,.5+u*.2,.1+gk*.1);teal.visible=true;const s1=.25;teal.scale.set(s1,s1,s1);teal.position.set(-1.7,.1,0);hot.visible=gk>.01;const s=s1*4.45*gk;hot.scale.set(Math.max(s,.01),lerp(.5,.9,gk),lerp(.5,.9,gk));hot.position.set(O.position.x-1.9,O.position.y-1.6,0);teal.position.y=O.position.y+1.4;teal.position.x=O.position.x-1.6;
  look(cam,V3(lerp(-3,-6,gk)+Math.sin(u)*2,lerp(5,5.5,u),lerp(18,37,gk)),V3(lerp(-.6,-3.4,gk),lerp(1,2.1,gk),0),42);S.sun.position.set(-30,40,45);S.hemi.intensity=.9;
  ov=()=>{big('4.5×',430,270,{c:C.hot,st:'#fff',s:pop(K.n45-.05,t,.3)});if(t<K.n45-.1)tag('WHAT NASA EXPECTED',540,330,{bg:C.wind,size:56,s:pop(K.e+.05,t,.25)});else tag('STRONGER',540,520,{bg:'#fff',c:C.ink,size:54,s:pop(K.n45+.35,t,.25)})};
 }else if(t<K.f2){ // plots that do not match
  sc=D.scene;const u=U(K.f,K.f2);D.card.visible=false;screen(D.l.T,g=>{g.lineWidth=5;g.strokeStyle='#27445c';for(let i=1;i<8;i++){g.beginPath();g.moveTo(i*128,60);g.lineTo(i*128,708);g.stroke();if(i<6){g.beginPath();g.moveTo(60,i*128);g.lineTo(964,i*128);g.stroke()}}
   const p=ss(-.1,.85,u);for(const[c,f]of[['#35d0df',q=>520-q*90],['#ff5a26',q=>520-q*90-Math.pow(q,2)*300]]){g.strokeStyle=c;g.lineWidth=20;g.lineCap='round';g.beginPath();for(let i=0;i<=60*p;i++){const q=i/60;g[i?'lineTo':'moveTo'](90+q*830,f(q)+Math.sin(i*1.7)*7)}g.stroke()}});
  look(cam,V3(lerp(-2,-11,u),lerp(7.5,6,u),lerp(17,13.5,u)),V3(-7.2,4.4,0),42);ov=()=>tag("NUMBERS DON'T MATCH",540,330,{bg:C.hot,s:pop(K.f+.5,t,.25),size:56});
 }else if(t<K.f3){ // memo
  sc=Q.scene;const u=U(K.f2,K.f3),d=eo(K.f2,K.f2+.5,t);Q.tray.visible=false;Q.memo.visible=true;Q.stack.forEach(m=>m.visible=true);Q.memo.position.set(lerp(6,.2,d),lerp(8,.42,d),lerp(8,.4,d));Q.memo.rotation.set(0,lerp(.9,.06,d),(1-d)*.5);const z=ss(K.some-.5,K.some+.5,t);
  look(cam,V3(lerp(-3,.9,u),lerp(20,18,z),lerp(15,8.5,z)),V3(.3,0,lerp(.4,.6,z)),lerp(44,40,z));ov=()=>tag('A NAVIGATOR’S MEMO',540,330,{s:pop(K.f2+.3,t,.25)*(1-ss(K.some-.3,K.some,t)),size:56});
 }else if(t<K.g){ // the empty tray
  sc=Q.scene;const u=U(K.f3,K.g);Q.memo.visible=true;Q.tray.visible=true;Q.tray.position.set(0,0,0);Q.stack.forEach(m=>m.visible=false);Q.memo.position.set(-11.5,.05,4);Q.memo.rotation.set(0,.35,0);
  look(cam,V3(lerp(-13,3,ss(0,.7,u)),lerp(23,19,u),lerp(24,27,u)),V3(lerp(-8,0,ss(0,.55,u)),0,1.2),44);ov=()=>tag('NEVER FILED',540,330,{bg:C.hot,s:pop(K.off,t,.25),size:64});
 }else if(t<K.h2){ // altitudes, true scale
  const u=U(K.g,K.h),inn=t>=K.h;lines.plan.visible=true;lines.lim.visible=t>K.n50-.1;lines.real.visible=t>K.n35-.35;const a0=-.075,a1=.075;S.hemi.intensity=.7;S.sun.position.set(-60,50,60);
  if(!inn){const p=alt(140,lerp(-.07,.045,u));O.position.copy(p);O.scale.setScalar(1.25);O.rotation.set(-.35,.3,-.05);O.visible=t<K.surv+2;const dn=ss(K.n50-.25,K.n50+.5,t);look(cam,V3(lerp(-14,8,u),lerp(24,13,dn),lerp(78,66,dn)),V3(0,lerp(19,14.5,dn),0),42)}
  else{const v=U(K.h,K.h2),p=alt(35,lerp(-.065,.02,eo(0,1,v)));O.position.copy(p);O.scale.setScalar(1.35);O.rotation.set(-.35,.3,-.16);heat(O,.5*v);burn(t,p,.9*v);look(cam,V3(lerp(8,-3,v),lerp(13,9.5,v),lerp(66,36,ss(0,1,v))),V3(lerp(0,2,v),lerp(14.5,8.4,v),0),42)}
  ov=()=>{if(!inn){const[a,b]=P2(alt(140,.028),cam);tag('140 MILES: THE PLAN',540,b-150,{bg:C.wind,size:50,s:pop(K.n140-.1,t,.25)});const[c,d]=P2(alt(50,0),cam);tag('50 MILES: THE LIMIT',540,d-52,{bg:C.glow,c:C.ink,size:50,s:pop(K.n50-.1,t,.25)})}else{big('35 MILES',430,170,{c:C.hot,st:'#fff',s:pop(K.n35-.1,t,.25)})}};
 }else if(t<K.i){ // the dish goes quiet
  sc=DS.scene;const u=U(K.h2,K.i),n=V3(0,1,0).applyEuler(DS.dish.rotation),foc=DS.dish.position.clone().addScaledVector(n,9);DS.rings.forEach((m,i)=>{const ph=((t*1.15+i/9*1)%1),q=(i+1-((t*2.6)%1))/9,d=q*62;const born=t-(-0);m.visible=t-(1-q)*0<K.cut+.12+(1-q)*1.0;m.position.copy(foc).addScaledVector(n,d);m.quaternion.setFromUnitVectors(V3(0,0,1),n);const s=1.4+d*.16;m.scale.set(s,s,1);m.material.opacity=.9*(1-q*.75)});
  look(cam,orb(lerp(.35,.85,u),lerp(66,58,u),lerp(9,13,u)),V3(4,19,0),46);
  ov=()=>{x.save();x.lineCap='round';x.lineJoin='round';for(const[l,c]of[[22,'#0c1a2a'],[10,t<K.cut+.15?'#35d0df':C.hot]]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();for(let X=150;X<=930;X+=6){const age=(930-X)/330,tt=t-age,live=tt<K.cut+.12;const y=1130+(live?Math.sin(tt*46)*46*(.6+.4*Math.sin(tt*7)):0);x[X===150?'moveTo':'lineTo'](X,y)}x.stroke()}x.restore();
   if(t<K.n49-.15)tag('SIGNAL LOST',540,330,{bg:C.hot,s:pop(K.cut,t,.25),size:64});else tag('49 SECONDS EARLY',540,330,{bg:'#fff',c:C.ink,s:pop(K.n49-.1,t,.25),size:64})};
 }else if(t<K.j){ // the fork in the road
  const u=U(K.i,K.j),v=ss(0,.9,u)*.42;lines.dn.visible=true;const kill=ss(K.nev,K.nev+.5,t),grow=ss(K.last-.2,K.higher+.2,t);lines.up.forEach((b,i)=>{b.visible=i/34<grow&&(kill<=0||(i/34>kill?true:false));b.material.color.set('#19b8c8')});
  const p=lines.dnC.getPointAt(v),q=lines.dnC.getPointAt(v+.02);O.position.copy(p);O.scale.setScalar(1.5);O.rotation.set(-.35,.35,Math.atan2(q.y-p.y,q.x-p.x)*.6);S.sun.position.set(-60,60,60);S.hemi.intensity=.75;
  look(cam,V3(p.x+lerp(2,6,u),lerp(40,24,u),lerp(68,84,u)),V3(p.x+lerp(13,9,u),lerp(22,17,u),0),46);
  ov=()=>{if(t<K.talked-.1)tag('ONE LAST CHANCE',540,330,{bg:C.wind,s:pop(K.last-.1,t,.25),size:60});else tag(t<K.nev?'TALKED ABOUT IT':'NEVER TAKEN',540,330,{bg:t<K.nev?'#fff':C.hot,c:t<K.nev?C.ink:'#fff',s:t<K.nev?pop(K.talked-.1,t,.25):pop(K.nev,t,.25),size:62})};
 }else if(t<K.k){ // gates that all say OK
  const c=G.c;sc=c.scene;const u=U(K.j,K.k),z=lerp(9,-44,Math.pow(u,.9));c.cube.position.set(0,5.7+Math.abs(Math.sin(t*16))*.07,z);c.cube.rotation.y=Math.sin(t*3)*.05;
  c.gates.forEach((g,i)=>{const ok=z<g.z+1.5,T=g.T;T.g.fillStyle=ok?'#0b8f9c':'#dfe5e6';T.g.fillRect(0,0,700,170);T.g.textAlign='center';txt(T.g,ok?'OK':'CHECK',350,130,120,ok?'#fff':'#7b8b95');T.t.needsUpdate=true});
  look(cam,V3(33,lerp(15,18,u),z+lerp(13,2,u)),V3(0,12.1,z-1.5),45);ov=()=>{const g=pop(K.m125-.1,t,.25);big('$125 MILLION',330,122,{s:g,c:t>K.gone?C.hot:'#fff',st:t>K.gone?'#fff':C.ink})};
 }else{ // metric or imperial
  const c=Q.c;sc=c.scene;const u=U(K.k,K.end),sd=ss(K.imp-.3,K.imp+.25,t);c.o.position.set(lerp(-8,3.2,ss(0,1,u)),4.6+Math.sin(t*1.5)*.35,-1);c.o.rotation.set(-.3,.5+u*.5,.08);c.r.rotation.set(0,0,0);c.r.position.x=lerp(9,3,u);
  look(cam,V3(lerp(-7,5,u),lerp(19,16,u),lerp(24,22,u)),V3(lerp(-3,1.5,u),2.1,-.4),48);
  ov=()=>{tag('PICK A SIDE',540,330,{bg:'#fff',c:C.ink,size:62,s:pop(K.k+.35,t,.3)});tag('METRIC',300,1130,{bg:C.wind,size:76,s:pop(K.met-.08,t,.28)});tag('IMPERIAL',735,1130,{bg:C.hot,size:76,s:pop(K.imp-.08,t,.28)})};
 }
 return{scene:sc,cam,overlay:ov}}
const sound=()=>({key:-4,pattern:2,beat:.3,hits:[['boom',.03,1],...['b','c','c2','d','e','f','f2','f3','g','h2','i','j','k'].map(k=>['whoosh',K[k]-.22,.26]),['thud',K.felt-.05,.7],['boom',K.y,.6],...[.55,1.45,2.35,2.95,3.6].map((q,i)=>['splash',K.c+q,.13,i%2?.4:-.4]),...[...Array(12)].map((_,i)=>['tick',K.c2+.1+i*.13,.2]),['beep',K.pounds-.1,.5,-.4],['beep',K.metric-.1,.5,.4],['boom',K.n45,1],['thud',K.f2+.42,.8],['thud',K.off,.7],['thud',K.n140,.5],['hit',K.n50,.5],['boom',K.n35,.9],...[0,.4,.8].map(d=>['beep',K.h2+d-.02,.25]),['powerdown',K.cut+.1,.7],['thud',K.n49,.6],['thud',K.last,.5],['boom',K.nev,.7],['boom',K.m125,.6],...[0,1,2,3].map(i=>['beep',K.j+.45+i*1.02,.4,(i%2-.5)*.4]),['thud',K.met-.03,.8,-.3],['thud',K.imp-.03,.8,.3]],
 beds:[['rumble',-.3,K.b,1],['wind',-.3,K.b,.7],['sparks',-.3,K.b,.25],['hum',K.c2,K.e,.25],['hum',K.f,K.f2,.25],['rumble',K.h,K.h2,.8],['wind',K.h2,K.i,.25],['rumble',K.i,K.j,.5]]});
run({setup,draw,sound});
