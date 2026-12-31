// Worked example: the Citicorp Center Short. Study how scenes, cuts and labels are built; give every new video its own scenes.
import {THREE,W,H,V3,C,clamp,lerp,ss,eo,pop,rng,mat,orb,look,beam,halo,city as makeCity,landMap,windSystem,rainSystem,arrow as mkArrow,x,P2,rr,big as big1,tag,run} from '/kit/lib.js';
const rnd=rng(7);
// ---------- city scene
const S=new THREE.Scene();S.fog=new THREE.Fog(C.sky,70,230);
const cam=new THREE.PerspectiveCamera(38,W/H,.5,600);
const hemi=new THREE.HemisphereLight('#ffffff','#9fb0ba',1.5);S.add(hemi);
const sun=new THREE.DirectionalLight('#fff4e2',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.15;
Object.assign(sun.shadow.camera,{left:-55,right:55,top:75,bottom:-45,near:1,far:260});S.add(sun,sun.target);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(700,700),mat('#cfd6d7'));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S.add(ground);
const plaza=new THREE.Mesh(new THREE.BoxGeometry(19,.3,19),mat('#e3e6e4'));plaza.position.y=.15;plaza.receiveShadow=true;S.add(plaza);
const CT=makeCity(S,{clear:(a,b)=>{const an=Math.atan2(a,b),ra=Math.hypot(a,b);return an>-.12&&an<1.12&&ra<74?0:an>-.95&&an<=-.12&&ra<84?7:null}}),city=CT.mesh,uN=CT.uN,uP=CT.uP;
// ---------- tower
const TY=7.3,HI=58,LO=48.5,HW=5;
function facade(em){const c=document.createElement('canvas');c.width=512;c.height=2048;const g=c.getContext('2d');const fl=59,ph=2048/fl;
 g.fillStyle=em?'#000':'#eef0ef';g.fillRect(0,0,512,2048);
 for(let k=0;k<fl;k++){const y=k*ph+ph*.34;if(!em){g.fillStyle='#7f98a6';g.fillRect(0,y,512,ph*.5);g.fillStyle='rgba(238,240,239,.55)';for(let q=0;q<=20;q++)g.fillRect(q*25.6-1.5,y,3,ph*.5)}
  else for(let q=0;q<20;q++){if(rnd()<.62){g.fillStyle=`rgba(255,${180+rnd()*40|0},${90+rnd()*50|0},${.55+rnd()*.45})`;g.fillRect(q*25.6+3,y,20,ph*.5)}}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const fMap=facade(0),fEm=facade(1);
function towerGeo(){const p=[],uv=[],n=[];const q=(a,b,c,d,side)=>{const N=V3().subVectors(b,a).cross(V3().subVectors(c,a)).normalize();
  const U=v=>side?[(Math.abs(N.x)>.5?v.z:v.x)/(2*HW)+.5,(v.y-TY)/(HI-TY)]:[.002,.999];
  for(const v of[a,b,c,a,c,d]){p.push(v.x,v.y,v.z);n.push(N.x,N.y,N.z);uv.push(...U(v))}};
 const h=HW;const A=V3(-h,TY,h),B=V3(h,TY,h),Cc=V3(h,TY,-h),D=V3(-h,TY,-h),A2=V3(-h,LO,h),B2=V3(h,LO,h),C2=V3(h,HI,-h),D2=V3(-h,HI,-h);
 q(A,B,B2,A2,1);q(B,Cc,C2,B2,1);q(Cc,D,D2,C2,1);q(D,A,A2,D2,1);q(A2,B2,C2,D2,0);q(D,Cc,B,A,0);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g}
const tg=towerGeo();
const bodyM=mat('#ffffff',{map:fMap,emissiveMap:fEm,emissive:'#ffffff',emissiveIntensity:0,roughness:.55,transparent:true});
const T=new THREE.Group();S.add(T);
const body=new THREE.Mesh(tg,bodyM);body.castShadow=body.receiveShadow=true;body.renderOrder=5;T.add(body);
const stiltM=mat(C.clay),stilts=[];
for(const[a,b]of[[0,HW-.8],[0,-HW+.8],[HW-.8,0],[-HW+.8,0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,TY,1.6),stiltM);m.position.set(a,TY/2,b);m.castShadow=m.receiveShadow=true;T.add(m);stilts.push(m)}
const core=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,TY,8),mat('#cdd4d6'));core.position.y=TY/2;core.castShadow=true;T.add(core);
// braces
const brM=mat(C.hot,{emissive:C.hot,emissiveIntensity:.35,roughness:.5}),B=new THREE.Group();T.add(B);const joints=[];
const tierH=(LO-TY)/6;
for(let f=0;f<4;f++){const g=new THREE.Group();g.rotation.y=f*Math.PI/2;const z=HW-.12;
 g.add(beam(V3(0,TY,z),V3(0,LO,z),.42,brM));
 for(let k=0;k<6;k++){const y0=TY+k*tierH,y1=y0+tierH;for(const s of[-1,1]){g.add(beam(V3(0,y0,z),V3(s*(HW-.1),y1,z),.4,brM));
   for(const u of[.3,.62]){const q=V3(s*(HW-.1)*u,lerp(y0,y1,u),z+.05);joints.push(q.clone().applyAxisAngle(V3(0,1,0),f*Math.PI/2))}}
  g.add(beam(V3(-HW+.1,y1,z),V3(HW-.1,y1,z),.2,brM))}
 for(const s of[-1,1])g.add(beam(V3(s*(HW-.1),TY,z),V3(s*(HW-.1),LO,z),.2,brM));B.add(g)}
// corner ghosts, church
const ghostM=new THREE.MeshBasicMaterial({color:C.wind,transparent:true,opacity:.5}),ghosts=[];
for(const a of[-1,1])for(const b of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,TY,1.5),ghostM);m.position.set(a*(HW-.75),TY/2,b*(HW-.75));S.add(m);ghosts.push(m)}
const churchM=mat('#c9a27e');const church=new THREE.Group();S.add(church);
{const sh=new THREE.Shape();sh.moveTo(-2.1,-2.1);sh.lineTo(2.1,-2.1);sh.lineTo(2.1,2.1);sh.lineTo(-1.0,2.1);sh.lineTo(-2.1,1.0);
 const g=new THREE.ExtrudeGeometry(sh,{depth:4.4,bevelEnabled:false});g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>2)p.setY(i,4.0+(p.getX(i)+p.getZ(i))*.33);g.computeVertexNormals();
 const m=new THREE.Mesh(g,churchM);m.castShadow=m.receiveShadow=true;church.add(m);church.position.set(4.3,.3,5.4);
 const c1=beam(V3(0,4.6,0),V3(0,7.0,0),.22,mat('#ffffff')),c2=beam(V3(-.7,6.2,0),V3(.7,6.2,0),.22,mat('#ffffff'));church.add(c1,c2);c1.position.z=c2.position.z=1.2;c1.position.x+=1.2;c2.position.x+=1.2}
// wind streaks & arrows
const windS=windSystem(S),wind=(t,a,m,s)=>windS(t,a,m,s,HW),arrow=c=>mkArrow(S,c);
const arC=[arrow(C.wind),arrow(C.wind),arrow(C.wind)],arF=[arrow(C.hot),arrow(C.hot),arrow(C.hot)];
function putArrows(A,ang,dist,sc,t,ys=[20,32,44]){A.forEach((g,i)=>{g.visible=sc>0.01;const d=dist+Math.sin(t*5+i*.8)*.7;g.position.set(-Math.cos(ang)*d,ys[i],-Math.sin(ang)*d);g.rotation.y=-ang;g.scale.setScalar(Math.max(sc,.001))})}
const doRain=rainSystem(S);
// weld sparks on tower
const wl=[...Array(4)].map(()=>{const l=new THREE.PointLight('#ffb04a',0,16,1.6);S.add(l);return l});
const jb=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,10,8),new THREE.MeshBasicMaterial({color:'#ffd27a',fog:false}),joints.length);jb.frustumCulled=false;T.add(jb);
const spr=[...Array(9)].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,fog:false}));T.add(s);s.visible=false;s.renderOrder=20;return s});
const order=joints.map((_,i)=>i).sort((a,b)=>((a*37)%97)-((b*37)%97));
function weld(t,prog,active){jb.visible=prog>0;const m=new THREE.Matrix4();const done=Math.floor(prog*joints.length);order.forEach((j,i)=>{const s=i<done?1:.0001;m.makeScale(s,s,s);m.setPosition(joints[j]);jb.setMatrixAt(j,m)});jb.instanceMatrix.needsUpdate=true;
 const vis=order.filter(j=>joints[j].z>4||joints[j].x>4);
 spr.forEach((s,i)=>{const slot=Math.floor(t*1.6+i*.37),j=vis[(slot*13+i*17)%vis.length];const fl=.55+.45*Math.sin(t*71+i*9)*Math.sin(t*43+i*5);s.visible=active;s.position.copy(joints[j]).multiplyScalar(1.02);s.scale.setScalar(5.5*fl+1.2);if(i<4){wl[i].position.copy(joints[j]).multiplyScalar(1.12);wl[i].position.y=joints[j].y;wl[i].intensity=active?70*fl:0}})}
// ---------- 16-year grid
const G=new THREE.Group();S.add(G);const minis=[],miniM=mat('#ffffff',{map:fMap,roughness:.6});
for(let i=0;i<16;i++){const g=new THREE.Group(),m=miniM.clone();const b=new THREE.Mesh(tg,m);b.castShadow=b.receiveShadow=true;g.add(b);for(const[a,c]of[[0,4.2],[0,-4.2],[4.2,0],[-4.2,0]]){const s=new THREE.Mesh(new THREE.BoxGeometry(1.6,TY,1.6),stiltM);s.position.set(a,TY/2,c);s.castShadow=true;g.add(s)}
 g.position.set((i%4-1.5)*25,0,(Math.floor(i/4)-1.5)*27);G.add(g);minis.push([g,m])}
// ---------- joint scene
const J=new THREE.Scene();J.background=new THREE.Color(C.sky);const jc=new THREE.PerspectiveCamera(34,W/H,.1,200);
const jh=new THREE.HemisphereLight('#ffffff','#8fa3ae',1.4),js=new THREE.DirectionalLight('#fff4e2',2.8);js.position.set(-8,14,12);js.castShadow=true;js.shadow.mapSize.set(2048,2048);js.shadow.normalBias=.03;Object.assign(js.shadow.camera,{left:-14,right:14,top:14,bottom:-14});J.add(jh,js);
const JR=new THREE.Group();JR.rotation.z=.62;J.add(JR);
const jback=new THREE.Mesh(new THREE.PlaneGeometry(120,120),mat('#cdd9de'));jback.position.z=-6;jback.receiveShadow=true;J.add(jback);
const jM=mat(C.hot,{roughness:.55});const jL=new THREE.Group(),jRt=new THREE.Group();JR.add(jL,jRt);
for(const[g,s]of[[jL,-1],[jRt,1]]){const mk=(w,h,d,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),jM);m.position.set(s*(w/2+.12),y,z);m.castShadow=m.receiveShadow=true;g.add(m)};mk(16,3.6,.45,0,1.2);mk(16,3.6,.45,0,-1.2);mk(16,.5,2.4,0,0)}
const pl=new THREE.Mesh(new THREE.BoxGeometry(5.6,2.9,.28),mat('#8b98a2',{metalness:.35,roughness:.45}));pl.position.z=1.57;pl.castShadow=pl.receiveShadow=true;JR.add(pl);
const bolts=[];{const g=new THREE.CylinderGeometry(.27,.27,.26,6);g.rotateX(Math.PI/2);const w=new THREE.CylinderGeometry(.37,.37,.07,20);w.rotateX(Math.PI/2);const bm=mat('#3d4a55',{metalness:.5,roughness:.4});
 for(const X of[-2.1,-1.0,1.0,2.1])for(const Y of[-.85,.85]){const b=new THREE.Group(),a=new THREE.Mesh(g,bm),c=new THREE.Mesh(w,mat('#aab4bb',{metalness:.4}));a.position.z=.15;a.castShadow=true;b.add(c,a);b.position.set(X,Y,1.74);JR.add(b);bolts.push(b)}}
const big=new THREE.Mesh(new THREE.BoxGeometry(8.4,3.3,.55),mat('#9aa8b2',{metalness:.35,roughness:.45}));big.castShadow=big.receiveShadow=true;JR.add(big);
const beadM=new THREE.MeshStandardMaterial({color:'#ffd9a0',emissive:'#ff8a1f',emissiveIntensity:1.6});
const NB=150,bead=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,8,6),beadM,NB);bead.frustumCulled=false;JR.add(bead);
const jl=new THREE.PointLight('#ffa640',0,14,1.4);JR.add(jl);const jsp=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,blending:THREE.AdditiveBlending,depthTest:false,transparent:true}));JR.add(jsp);
const NK=120,sk=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#ffd890'}),NK);sk.frustumCulled=false;JR.add(sk);const ks=[...Array(NK)].map(()=>[rnd(),rnd(),rnd(),rnd()]);
function beadAt(w,h,z,p,t){bead.visible=p>0;const per=2*(w+h),m=new THREE.Matrix4();const P=u=>{let d=u*per;if(d<w)return[-w/2+d,h/2];d-=w;if(d<h)return[w/2,h/2-d];d-=h;if(d<w)return[w/2-d,-h/2];d-=w;return[-w/2,-h/2+d]};
 for(let i=0;i<NB;i++){const u=i/NB,s=u<=p?1:.0001,[a,b]=P(u);m.makeScale(s,s,s);m.setPosition(a,b,z);bead.setMatrixAt(i,m)}bead.instanceMatrix.needsUpdate=true;
 const act=p>0&&p<1,[a,b]=P(clamp(p,0,.9999)),fl=.7+.3*Math.sin(t*83)*Math.sin(t*47);jl.intensity=act?55*fl:0;jl.position.set(a,b,z+1.2);jsp.visible=act;jsp.position.set(a,b,z+.3);jsp.scale.setScalar(2.9*fl+.8);
 sk.visible=act;if(act){ks.forEach((k,i)=>{const life=.45+k[0]*.35,u=((t+k[1]*3)%life)/life,an=k[2]*6.28,v=2.5+k[3]*5;const px=a+Math.cos(an)*v*u*life,py=b+Math.sin(an)*v*u*life-5*u*u*life,s=.07*(1-u);m.makeScale(s,s,s);m.setPosition(px,py,z+.3+k[0]*2*u);sk.setMatrixAt(i,m)});sk.instanceMatrix.needsUpdate=true}}
// ---------- map scene
const M=new THREE.Scene();M.background=new THREE.Color('#16495a');const mc=new THREE.PerspectiveCamera(36,W/H,.1,300);
const mh=new THREE.HemisphereLight('#ffffff','#3c6f80',1.35),ms=new THREE.DirectionalLight('#fff2dd',2.6);ms.position.set(-14,22,-6);ms.castShadow=true;ms.shadow.mapSize.set(2048,2048);ms.shadow.normalBias=.04;Object.assign(ms.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:80});M.add(mh,ms);
const sea=new THREE.Mesh(new THREE.PlaneGeometry(200,200),mat('#1c5a6d',{roughness:.7}));sea.rotation.x=-Math.PI/2;sea.receiveShadow=true;M.add(sea);
const PJ=(lon,lat)=>[(lon+72)*Math.cos(38.5*Math.PI/180)*1.25,-(lat-38.5)*1.25];
const [nx,nz]=PJ(-73.97,40.76);const pin=new THREE.Group();M.add(pin);pin.position.set(nx,.45,nz);{const m=new THREE.Mesh(tg,mat(C.hot,{emissive:C.hot,emissiveIntensity:.25}));m.scale.setScalar(.042);m.castShadow=true;pin.add(m)}
const NP=420,puffM=mat('#ffffff',{roughness:1,emissive:'#9db4c0',emissiveIntensity:.25}),puff=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),puffM,NP);puff.castShadow=true;puff.receiveShadow=true;puff.frustumCulled=false;M.add(puff);
const pf=[...Array(NP)].map((_,i)=>{const arm=i%3,u=Math.pow(rnd(),.75);return{r:.5+u*3.5,a:arm*2.094+(rnd()-.5)*(.95-.35*u),s:(.52-.3*u)*(.7+rnd()*.6),y:.9+(1-u)*.7+rnd()*.25}});
const path=new THREE.CatmullRomCurve3([[-74,30.5],[-73.8,33.5],[-73.2,36],[-71.6,37.7],[-68.2,39.2],[-63.5,41.6],[-57,45]].map(p=>{const[a,b]=PJ(...p);return V3(a,0,b)}));
const trail=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:C.hot}));M.add(trail);trail.position.y=.12;
function hurricane(t,u){const c=path.getPointAt(clamp(u,0,1)),m=new THREE.Matrix4();pf.forEach((p,i)=>{const a=p.a-1.78*Math.log(p.r)+t*.95;const px=c.x+Math.cos(-a)*p.r,pz=c.z+Math.sin(-a)*p.r;const s=p.s;m.makeScale(s,s*.62,s);m.setPosition(px,p.y+.35,pz);puff.setMatrixAt(i,m)});puff.instanceMatrix.needsUpdate=true;return c}
const skyC=new THREE.Color(),cA=new THREE.Color(C.sky),cN=new THREE.Color(C.night),cS=new THREE.Color('#31485a');
function env(n,storm=0,p=1){uN.value=n;uP.value=p;skyC.copy(cA).lerp(cN,n).lerp(cS,storm);S.background=skyC;S.fog.color.copy(skyC);hemi.intensity=lerp(1.5,.55,n)*(1-storm*.45);hemi.color.set(n>.5?'#8fb0d8':'#ffffff');sun.intensity=lerp(2.6,.75,n)*(1-storm*.72);sun.color.set(n>.5?'#9dbbe6':'#fff4e2');bodyM.emissiveIntensity=n*p*.95;ground.material.color.set('#cfd6d7')}
function sunAt(a,e=.9){sun.position.set(Math.sin(a)*70*Math.cos(e),70*Math.sin(e)+15,Math.cos(a)*70*Math.cos(e));sun.target.position.set(0,14,0)}
function reset(){T.visible=true;T.rotation.set(0,0,0);B.visible=false;bodyM.opacity=1;body.castShadow=true;bodyM.depthWrite=true;ghosts.forEach(g=>g.visible=false);church.visible=true;churchM.color.set('#dfe3e2');churchM.emissive.set('#000');stiltM.color.set(C.clay);stiltM.emissive.set('#000');wind(0,0,0);arC.concat(arF).forEach(a=>a.visible=false);doRain(0,false);weld(0,0,false);G.visible=false;city.visible=true;CT.trees.visible=true;plaza.visible=true;S.fog.near=70;S.fog.far=230;sunAt(-.7,.8);wl.forEach(l=>l.intensity=0)}
function xray(k){bodyM.opacity=lerp(1,.16,k);B.visible=k>.02;bodyM.depthWrite=k<.05;body.castShadow=k<.5}
let K={};
// ---------- timeline
function draw(t){reset();let sc=S,ca=cam,ov=()=>{};
 if(t<K.b0){ // a: hook
  env(.8,.28);sunAt(-.6,.75);const u=t/K.b0;look(cam,orb(lerp(.62,.3,u),lerp(36,50,ss(0,1,u)),lerp(3.4,6,u)),V3(0,lerp(22,27,u),0),54);
  const lurch=eo(0,.45,t)*.16*(1-ss(.55,1.6,t)),lean=lurch+eo(K.knock,K.knock+.7,t)*.3*(1-ss(K.told-1.1,K.told-.5,t));T.rotation.z=-lean+Math.sin(t*7)*.008;
  wind(t,0,1,60);doRain(t,true);
  ov=()=>{const q=ss(K.told-.35,K.told-.15,t);tag('HE THOUGHT IT COULD FALL',540,330,{bg:C.hot,size:54,s:1-q});tag('NOBODY INSIDE WAS TOLD',540,330,{bg:'#fff',c:C.ink,size:58,s:pop(K.told-.15,t,.25)})};
 }else if(t<K.c0){ // b: stilts
  env(0);sunAt(-.35,.72);const u=(t-K.b0)/(K.c0-K.b0);const d=ss(0,.42,u);
  look(cam,orb(lerp(.15,.62,ss(0,1,u)),lerp(58,31,d),lerp(26,9.5,d)),V3(lerp(0,.6,d),lerp(27,1.6,d),0),lerp(48,46,d));
  const h=ss(K.stilts-.1,K.stilts+.3,t);stiltM.color.set(C.clay).lerp(new THREE.Color(C.hot),h);
  const g=pop(K.not-.05,t,.3)*(1-ss(K.because,K.because+.3,t));ghosts.forEach(m=>{m.visible=g>.02;m.scale.set(1,Math.max(g,.01),1);m.position.y=TY/2*g});
  const q=ss(K.church-.15,K.church+.2,t);churchM.color.set('#dfe3e2').lerp(new THREE.Color(C.glow),q);
  ov=()=>{if(g>.05)ghosts.forEach((m,i)=>{if(i===0)return;const[a,b]=P2(m.position.clone().setY(TY*.55),cam);x.save();x.translate(a,b);x.scale(g,g);x.lineCap='round';for(const[l,s]of[[34,C.ink],[18,'#fff']]){x.lineWidth=l;x.strokeStyle=s;x.beginPath();x.moveTo(-34,-34);x.lineTo(34,34);x.moveTo(34,-34);x.lineTo(-34,34);x.stroke()}x.restore()});
   if(q>0){const[a,b]=P2(V3(5.2,8.0,6.4),cam);tag('CHURCH',clamp(a,170,800),b-70,{bg:C.glow,c:C.ink,s:pop(K.church-.1,t,.3),size:46})}
   big1('1978',430,250,{s:pop(K.y1978-.05,t,.3)*(1-ss(K.stilts-.3,K.stilts,t))})};
 }else if(t<K.d0){ // c: corner wind
  env(0,.12);sunAt(-.9,.8);const u=(t-K.c0)/(K.d0-K.c0);const ang=Math.PI/4;
  look(cam,orb(lerp(-.05,-.42,ss(0,1,u)),lerp(74,66,u),lerp(66,52,u)),V3(0,25,0),44);
  putArrows(arC,ang,lerp(26,9.4,eo(K.c0+.15,K.hitting+.25,t)),pop(K.c0,t,.3)*1.25,t);wind(t,ang,ss(K.c0,K.c0+.5,t),44);
  T.rotation.z=-ss(K.corners,K.corners+.3,t)*.018*(1+Math.sin(t*9)*.6);T.rotation.x=ss(K.corners,K.corners+.3,t)*.018*(1+Math.sin(t*9)*.6);
  ov=()=>{tag('CORNER WIND',540,330,{bg:C.wind,s:pop(K.corners-.1,t,.3),size:58})};
 }else if(t<K.d1){ // d1: xray
  env(0);sunAt(-.5,.75);const u=(t-K.d0)/(K.d1-K.d0);xray(ss(K.d0,K.steel+.2,t));look(cam,orb(lerp(.75,.5,u),lerp(62,40,ss(0,1,u)),lerp(30,24,u)),V3(0,lerp(29,24,u),0),46);
  ov=()=>{};
 }else if(t<K.e0){ // d2: joint closeup
  sc=J;ca=jc;const u=(t-K.d1)/(K.e0-K.d1);J.background.set(C.sky);jh.intensity=1.4;js.intensity=2.8;look(jc,V3(lerp(-5,4,u),lerp(3,5,u),lerp(25,21,u)),V3(0,.6,.5),36);
  const sw=K.theyd;const boltMode=t>=sw-.05;big.visible=false;pl.visible=true;pl.material.color.set('#8b98a2');jL.position.x=jRt.position.x=0;
  if(!boltMode){bolts.forEach(b=>b.visible=false);beadAt(5.7,3.0,1.5,ss(K.d1+.1,sw-.35,t)*1.0001,t);beadM.emissiveIntensity=1.6}
  else{beadAt(1,1,0,0,t);const pull=ss(K.weaker-.35,K.weaker+.35,t);const wob=pull*Math.sin(t*60)*.03;bolts.forEach((b,i)=>{const a=pop(sw+i*.07,t,.2);b.visible=a>.01;b.position.z=1.74+(1-Math.min(a,1))*5;b.children.forEach(q=>q.material.emissive&&q.material.emissive.set('#ff3a10')&&(q.material.emissiveIntensity=pull*.7));b.rotation.z=pull*.5*(i%2?1:-1)});jL.position.x=-pull*.55+wob;jRt.position.x=pull*.55-wob}
  ov=()=>{if(!boltMode)tag('PLANNED: WELDED',540,330,{s:pop(K.d1+.05,t,.25),size:58});else{tag('BUILT: BOLTED',540,330,{bg:C.hot,s:pop(sw,t,.25),size:58})}};
 }else if(t<K.e1){ // e1: power cut
  const off=t>K.cut+.06?((t<K.cut+.16||(t>K.cut+.26&&t<K.cut+.34))?.45:0):1;env(1,.12,off);sunAt(-.6,.7);if(off===0){hemi.intensity*=.95}
  const u=(t-K.e0)/(K.e1-K.e0);look(cam,orb(lerp(-.6,-.35,u),lerp(66,58,u),lerp(20,26,u)),V3(0,28,0),50);doRain(t,true);wind(t,0,ss(K.storme-.2,K.storme+.3,t)*.7,64);
  if(t>K.cut&&t<K.cut+.09){hemi.intensity=4}
  ov=()=>{if(t>K.cut+.3)tag('POWER OUT',540,330,{bg:'#fff',c:C.ink,s:pop(K.cut+.3,t,.25),size:58})};
 }else if(t<K.f0){ // e2: 1 in 16
  env(0);T.visible=false;city.visible=false;CT.trees.visible=false;plaza.visible=false;church.visible=false;G.visible=true;S.fog.near=330;S.fog.far=700;sunAt(-.6,.85);
  const u=(t-K.e1)/(K.f0-K.e1);look(cam,orb(lerp(.22,.34,u),lerp(150,142,u),lerp(225,215,u)),V3(4,0,18),50);
  const n=clamp(Math.floor((t-K.about+.25)/((K.y16-K.about+.35)/16))+1,0,16);
  minis.forEach(([g,m],i)=>{const cur=i===n-1;m.color.set(cur?(i===15?C.hot:C.glow):i<n?'#b9c9d0':'#ffffff');g.scale.setScalar(cur&&i<15?1.08:1);g.rotation.x=i===15?eo(K.y16+.05,K.y16+.65,t)*1.2:0});
  ov=()=>{big1(n<16?`YEAR ${Math.max(n,1)}`:'1 IN 16',318,n<16?170:210,{c:n===16?C.hot:'#fff',st:n===16?'#fff':C.ink,s:n===16?.85+.15*pop(K.y16-.1,t,.25):pop(K.about-.3,t,.25)})};
 }else if(t<K.f1){ // f1: night welding wide
  env(1);sunAt(-.8,.8);xray(.86);bodyM.emissiveIntensity=.12;const u=(t-K.f0)/(K.f1-K.f0);look(cam,orb(lerp(.35,.75,u),lerp(56,46,u),lerp(12,22,u)),V3(0,lerp(27,25,u),0),50);weld(t,ss(0,1.4,u)*.6,true);
  ov=()=>{tag('AUGUST 1978',540,330,{s:pop(K.f0+.1,t,.3),size:58})};
 }else if(t<K.f2){ // f2: plate closeup
  sc=J;ca=jc;const u=(t-K.f1)/(K.f2-K.f1);J.background.set('#0f1f31');jh.intensity=.55;js.intensity=.8;look(jc,V3(lerp(5,-3,u),lerp(4,2,u),lerp(22,19,u)),V3(0,.3,1),36);pl.visible=true;jL.position.x=jRt.position.x=0;bolts.forEach(b=>{b.visible=true;b.rotation.z=0;b.position.z=1.74;b.children.forEach(q=>q.material.emissive&&(q.material.emissiveIntensity=0))});
  const d=eo(K.f1,K.f1+.55,t);big.visible=true;big.position.z=lerp(12,2.15,d);beadAt(8.5,3.4,1.95,ss(K.f1+.55,K.f2-.1,t),t);
  ov=()=>{tag('NEW STEEL PLATE',540,330,{s:pop(K.f1+.35,t,.25),size:58})};
 }else if(t<K.g0){ // f3: morning
  const u=(t-K.f2)/(K.g0-K.f2),n=1-ss(K.f2,K.f2+.9,t);env(n);sunAt(lerp(-1.5,-.5,ss(0,.6,u)),lerp(.25,.8,ss(0,.6,u)));xray((1-ss(K.f2,K.f2+.7,t))*.86);if(n<.9&&n>.1)skyC.lerp(new THREE.Color('#f3b98a'),Math.sin(n*Math.PI)*.55);
  look(cam,orb(lerp(.75,.2,ss(0,1,u)),lerp(48,60,u),lerp(20,14,u)),V3(0,27,0),50);
  ov=()=>{const p=pop(K.routine-.25,t,.25);if(p>0){x.save();x.translate(540,390);x.rotate(-.05);x.scale(p,p);x.fillStyle='#fff';rr(-330,-110,660,190,18);x.fill();x.fillStyle=C.ink;x.textAlign='center';x.font='800 38px DM';x.fillText('OFFICIAL STORY',0,-48);x.font='92px AB';x.fillText('“ROUTINE”',0,46);x.restore()}};
 }else if(t<K.h0){ // g: hurricane
  sc=M;ca=mc;const turn=K.andthen;const u=t<turn?lerp(.0,.44,ss(K.g0-.6,turn+.4,t)):0;const p=lerp(lerp(0,.37,clamp((t-K.g0)/(turn-K.g0))),1,ss(turn-.1,K.h0+.8,t));
  const h=hurricane(t,p);const v=(t-K.g0)/(K.h0-K.g0);look(mc,V3(lerp(1,4,v),lerp(24,27,v),lerp(17,14,v)),V3(lerp(-.6,2.6,v),0,lerp(1.4,-1.0,v)),46);
  {const n=Math.max(2,Math.floor(p*60));const pts=[...Array(n)].map((_,i)=>path.getPointAt(p*i/(n-1)));trail.geometry.dispose();trail.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,n*2),.11,6)}
  ov=()=>{const[a,b]=P2(V3(nx,3.1,nz),mc);tag('NEW YORK',clamp(a,170,800),b-40,{bg:C.hot,size:44,s:pop(K.g0+.1,t,.3)});const[e,f]=P2(V3(h.x,1,h.z),mc);
   const hp=pop(K.hurr-.05,t,.25);if(hp>0&&t<K.andthen+1.1)tag('HURRICANE ELLA',clamp(e,230,800),Math.min(f+110,1130),{s:hp,size:46});tag('REPAIRS: HALF DONE',540,330,{bg:'#fff',c:C.ink,s:pop(K.half-.1,t,.3)*(1-ss(K.andthen,K.andthen+.3,t)),size:54})};
 }else if(t<K.i0){ // h: years pass
  const u=(t-K.h0)/(K.i0-K.h0),e=ss(.02,.8,u),cyc=e*17*2;const night=ss(.2,.75,.5-.5*Math.cos(cyc*Math.PI*.35))*(u<.8?1:0)*(1-ss(.7,.8,u));env(night);sunAt(-.7+cyc*.9*(1-ss(.8,.82,u)),.75);
  look(cam,orb(lerp(.2,.95,u),62,lerp(16,24,u)),V3(0,27,0),50);const y=Math.round(lerp(1978,1995,e));ov=()=>big1(String(y),430,250,{s:.9+.1*pop(K.y1995,t,.3),c:y===1995?C.glow:'#fff'});
 }else if(t<K.j0){ // i: twist
  env(0);sunAt(-.55,.8);const u=(t-K.i0)/(K.end-K.i0);const z=ss(K.the2-.2,K.the2+1.2,t);
  look(cam,orb(lerp(lerp(.95,-.12,ss(K.i0,K.corner2,t)),.42,z),lerp(lerp(62,76,ss(K.i0,K.corner2,t)),33,z),lerp(lerp(24,50,ss(K.i0,K.corner2,t)),3.2,z)),V3(0,lerp(26,21,z),0),lerp(48,54,z));
  const a=pop(K.corner2-.1,t,.3)*(1-ss(K.the2-.4,K.the2-.1,t)),b=pop(K.werent,t,.35)*(1-ss(K.the2-.4,K.the2-.1,t));
  putArrows(arC,-Math.PI/4,9.0,a*.8,t,[20,29.5,39]);putArrows(arF,Math.PI,6.6,b*1.5,t,[20,29.5,39]);
  const ok=ss(K.safe-.1,K.safe+.4,t);
  ov=()=>{big1('2019',430,250,{s:pop(K.y2019-.05,t,.3)*(1-ss(K.corner2-.35,K.corner2-.1,t))});
   tag('CORNER WIND',235,400,{bg:C.wind,s:a,size:42});tag('HEAD-ON WIND',845,400,{bg:C.hot,s:b,size:42});
   const s=pop(K.safe-.1,t,.3);if(s>0){x.save();x.translate(540,370);x.rotate(-.05);x.scale(s,s);x.fillStyle=C.ink;rr(-260,-112,520,212,18);x.fill();x.fillStyle=C.glow;x.textAlign='center';x.font='104px AB';x.font='116px AB';x.fillText('SAFE',0,2);x.fillStyle='#fff';x.font='60px AB';x.fillText('ALL ALONG?',0,70);x.restore()}};
 }else{ // j: the question
  const u=(t-K.j0)/(K.end-K.j0);env(ss(K.j0,K.j0+1,t));sunAt(-.55,.8);look(cam,orb(lerp(.42,.62,ss(0,1,u)),lerp(33,40,u),lerp(3.2,4.4,u)),V3(0,lerp(21,25,u),0),54);
  ov=()=>{const p=pop(K.want-.5,t,.3);if(p>0){x.save();x.translate(540,400);x.scale(p,p);x.fillStyle='#fff';rr(-470,-140,940,260,22);x.fill();x.fillStyle=C.ink;x.textAlign='center';x.font='86px AB';x.fillText('WOULD YOU',0,-32);x.fillText('WANT TO KNOW?',0,72);x.restore()}
   const q=pop(K.comments-.45,t,.3),q2=pop(K.comments-.25,t,.3);tag('YES',330,680,{bg:C.glow,c:C.ink,size:96,s:q});tag('NO',750,680,{bg:C.hot,size:96,s:q2})};
 }
 return{scene:sc,cam:ca,overlay:ov}}
async function setup({at:wt,start:b,dur}){await landMap(M,{box:[-112,-45,20,64],center:[-72,38.5],k:1.25});
 K={b0:b('b'),c0:b('c'),d0:b('d'),e0:b('e'),f0:b('f'),g0:b('g'),h0:b('h'),i0:b('i'),end:dur,j0:b('j'),y1978:wt('b','1978'),told:wt('a','told'),knock:wt('a','knock'),want:wt('j','want'),comments:wt('j','comments'),stilts:wt('b','stilts'),not:wt('b','not'),because:wt('b','because'),church:wt('b','church'),hitting:wt('c','hitting'),corners:wt('c','corners'),steel:wt('d','steel'),d1:wt('d','supposed')-.1,theyd:wt('d',"they'd"),weaker:wt('d','weaker'),storme:wt('e','storm'),cut:wt('e','cut'),e1:wt('e','winds')+1.25,about:wt('e','could'),y16:wt('e','16'),f1:wt('f','covered')-.05,f2:wt('f','by')-.12,routine:wt('f','routine'),half:wt('g','half'),hurr:wt('g','hurricane'),andthen:wt('g','and'),y1995:wt('h','1995'),y2019:wt('i','2019'),corner2:wt('i','corner'),werent:wt('i',"weren't"),the2:wt('i','the',3),safe:wt('i','safe')};}
const sound=()=>({hits:[...['b0','c0','d0','e0','e1','f0','f1','f2','g0','h0','i0'].map(k=>['whoosh',K[k]-.25,.28]),['boom',.05,1],['whoosh',K.j0-.25,.28],['boom',K.y1978,.6],['boom',K.knock,1],['boom',K.stilts,.5],...['not','church','corners','hurr','y1995','y2019','werent','safe','routine','told','want','comments'].map(k=>['thud',K[k]-.03,.6]),
 ...[0,1,2,3,4,5,6,7].map(i=>['hit',K.theyd+.12+i*.07,.42,(i%4-1.5)*.3]),['boom',K.weaker,.7],['powerdown',K.cut,.55],...[...Array(15)].map((_,i)=>['tick',K.about-.25+i*(K.y16-K.about+.35)/16,.24]),['boom',K.y16+.35,1],['thud',K.f1+.3,1.1]],
 beds:[['wind',-.3,K.b0,.5],['wind',K.c0,K.d0,.32],['wind',K.e0,K.e1,.42],['wind',K.g0,K.h0+.4,.42],['rain',-.3,K.b0,1],['rain',K.e0,K.e1,1],['sparks',K.d1+.1,K.theyd-.35,.32],['sparks',K.f0,K.f1,.22],['sparks',K.f1+.55,K.f2-.1,.42]],brighten:K.i0});
run({setup,draw,sound});
