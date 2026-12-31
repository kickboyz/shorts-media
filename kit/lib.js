// Shorts kit: shared drawing library. Vertical 1080x1920, or widescreen 1920x1080 when script.json has "wide": true. Deterministic: every frame is draw(t).
import * as THREE from 'three';
export {THREE};
export const WIDE=!!window.WIDE,W=WIDE?1920:1080,H=WIDE?1080:1920,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
// Palette: white model world, orange = danger/what matters, teal = wind/water/force, amber = highlight, ink = night + outlines
export const C={sky:'#c9d6dc',clay:'#eceeec',clay2:'#dfe3e2',ink:'#0c1a2a',night:'#0a1626',hot:'#ff4f1a',wind:'#0b8f9c',glow:'#ffc046',steel:'#7d8b96'};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,u)=>a+(b-a)*u;
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};            // smooth 0..1 between times a and b
export const eo=(a,b,x)=>{x=clamp((x-a)/(b-a));return 1-Math.pow(1-x,3)};       // ease-out
export const pop=(a,x,d=.35)=>{x=clamp((x-a)/d);const c=1.9;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // label pop-in scale
export const rng=(s=7)=>()=>(s=(s*16807)%2147483647)/2147483647;               // seeded random: never use Math.random
export const mat=(c,p={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,metalness:0,...p});
export const orb=(a,rad,y)=>V3(Math.sin(a)*rad,y,Math.cos(a)*rad);
export function look(c,p,q,fov){c.position.copy(p);c.up.set(0,1,0);c.lookAt(q);if(fov&&c.fov!==fov){c.fov=fov;c.updateProjectionMatrix()}}
export function camera(fov=40,near=.5,far=600){return new THREE.PerspectiveCamera(fov,W/H,near,far)}
// scene with sky light + one shadow-casting sun. span = half-width of the shadowed area
export function stage({bg=C.sky,fog=null,span=55,hemi=1.5,sun=2.6,sunPos=[-30,60,35]}={}){const s=new THREE.Scene();s.background=new THREE.Color(bg);if(fog)s.fog=new THREE.Fog(bg,...fog);
 const h=new THREE.HemisphereLight('#ffffff','#9fb0ba',hemi),d=new THREE.DirectionalLight('#fff4e2',sun);d.position.set(...sunPos);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.bias=-.0006;d.shadow.normalBias=span*.003;
 Object.assign(d.shadow.camera,{left:-span,right:span,top:span*1.35,bottom:-span,near:1,far:span*5+60});s.add(h,d,d.target);return{scene:s,hemi:h,sun:d}}
export function box(w,h,d,m,x=0,y=0,z=0){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;return b}
export function ground(size=700,c='#cfd6d7'){const g=new THREE.Mesh(new THREE.PlaneGeometry(size,size),mat(c));g.rotation.x=-Math.PI/2;g.receiveShadow=true;return g}
export function beam(a,b,t,m){const d=V3().subVectors(b,a),g=new THREE.Mesh(new THREE.BoxGeometry(t,d.length(),t),m);g.position.copy(a).addScaledVector(d,.5);g.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());g.castShadow=true;return g}
// big 3D arrow, tip at local origin pointing +x
export function arrow(scene,c){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.6,fog:false});const s=new THREE.Mesh(new THREE.BoxGeometry(7,1.5,1.5),m);s.position.x=-6.2;const h=new THREE.Mesh(new THREE.ConeGeometry(1.9,3.2,4),m);h.rotation.z=-Math.PI/2;h.position.x=-1.6;g.add(s,h);scene.add(g);g.visible=false;return g}
export const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,236,190,1)');q.addColorStop(.25,'rgba(255,170,60,.65)');q.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
export function glowSprite(parent){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,fog:false}));s.visible=false;s.renderOrder=20;parent.add(s);return s}
// rain(t,on) : falling lines filling a box around the origin
export function rainSystem(scene,{n=700,span=90,h=80,seed=5}={}){const r=rng(seed),g=new THREE.BufferGeometry(),p=new Float32Array(n*6),s=[...Array(n)].map(()=>[r()*span-span/2,r()*h,r()*span-span/2]);g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const o=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#cfe6f2',transparent:true,opacity:.42,fog:false}));o.frustumCulled=false;scene.add(o);
 return(t,on)=>{o.visible=on;if(!on)return;s.forEach((q,i)=>{const y=((q[1]-t*62)%h+h)%h,x=q[0]+(h-y)*.35-14;p.set([x,y,q[2],x-.75,y+2.1,q[2]],i*6)});g.attributes.position.needsUpdate=true}}
// wind(t,angle,amount 0..1,speed,clearRadius) : streaks that bend around an object of that radius at the origin
export function windSystem(scene,{n=90,color=C.wind,span=46,y0=9,h=46,seed=9}={}){const r=rng(seed),m0=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.85,fog:false}),o=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),m0,n);o.frustumCulled=false;scene.add(o);const sd=[...Array(n)].map(()=>[r(),r(),r(),r()]);
 return(t,ang,amt,spd=34,rad=5)=>{o.visible=amt>0;if(!amt)return;const m=new THREE.Matrix4(),ax=V3(0,1,0),q=new THREE.Quaternion().setFromAxisAngle(ax,-ang);
  sd.forEach((s,i)=>{const L=90,u=((s[0]*L+t*spd*(.7+s[1]*.6))%L)-L/2,v=(s[2]-.5)*span,y=y0+s[3]*h;let vv=v;if(Math.abs(v)<rad*1.5){const k=ss(-22,-7,u);vv=v+Math.sign(v||1)*k*(rad*1.55-Math.abs(v))}
   const e=(i<n*amt?1:0)*ss(-45,-34,u)*(1-ss(30,45,u));m.compose(V3(u,y,vv).applyAxisAngle(ax,-ang),q,V3(5.5*(.6+s[1]),.13*e+.0001,.13*e+.0001));o.setMatrixAt(i,m)});o.instanceMatrix.needsUpdate=true}}
// White model city. clear(x,z) returns null (keep), a max height, or 0 for park. Returns {mesh,trees,uN,uP}: uN.value 0 day..1 night windows, uP.value 1 power on
export function city(scene,{range=7,step=23,skipCenter=true,clear=()=>null,tall=34,seed=7}={}){const r=rng(seed),uN={value:0},uP={value:1},M=mat('#ffffff');
 M.onBeforeCompile=s=>{s.uniforms.uN=uN;s.uniforms.uP=uP;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vNw;').replace('#include <begin_vertex>','#include <begin_vertex>\n vec4 wq=instanceMatrix*vec4(position,1.);vW=wq.xyz;vNw=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vNw;uniform float uN;uniform float uP;float h2(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}').replace('#include <emissivemap_fragment>',`float sd=step(abs(vNw.y),.5);float hu=abs(vNw.x)>.5?vW.z:vW.x;vec2 cc=vec2(hu*1.15,vW.y);vec2 f=fract(cc);float win=sd*step(.22,f.x)*step(f.x,.8)*step(.28,f.y)*step(f.y,.78)*step(.6,vW.y);
  diffuseColor.rgb*=1.-win*.17*(1.-uN);float lit=step(.55,h2(vec3(floor(cc),floor(vW.x*.12+vW.z*.17))));totalEmissiveRadiance+=win*lit*uN*uP*vec3(1.,.72,.36)*.75;`)};
 const bl=[],parks=[];for(let i=-range;i<=range;i++)for(let j=-range;j<=range;j++){if(skipCenter&&!i&&!j)continue;const near=Math.max(Math.abs(i),Math.abs(j)),k=step/5;
  for(const[a,b]of[[-k,-k],[k,-k],[-k,k],[k,k]]){if(r()<.08)continue;const w=step*.3+r()*1.8,d=step*.3+r()*1.8;let h=near<2?4+r()*13:5+Math.pow(r(),2)*tall;const X=i*step+a,Z=j*step+b,c=clear(X,Z);if(c===0){h=.5;parks.push([X,Z])}else if(c!==null)h=Math.min(h,c);
   bl.push([X,h/2,Z,w,h,d]);if(h>18)bl.push([X,h+1.4,Z,w*.55,2.8,d*.55])}}
 const o=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M,bl.length),m=new THREE.Matrix4(),c=new THREE.Color();bl.forEach((b,i)=>{m.makeScale(b[3],b[4],b[5]);m.setPosition(b[0],b[1],b[2]);o.setMatrixAt(i,m);const g=.83+r()*.13;c.setRGB(g*.985,g,g);o.setColorAt(i,c)});o.castShadow=o.receiveShadow=true;scene.add(o);
 const pt=[];parks.forEach(([a,b])=>{for(let i=0;i<5;i++)if(r()<.75)pt.push([a+(r()-.5)*6.4,b+(r()-.5)*6.4,.55+r()*.5])});const tr=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),mat('#b9c8bf'),Math.max(1,pt.length));pt.forEach((q,i)=>{m.makeScale(q[2],q[2]*1.15,q[2]);m.setPosition(q[0],1.3+q[2]*.4,q[1]);tr.setMatrixAt(i,m)});tr.castShadow=tr.receiveShadow=true;scene.add(tr);return{mesh:o,trees:tr,uN,uP}}
// Extruded land map. box=[lon0,lon1,lat0,lat1]; center=[lon,lat]; k = units per degree latitude. Returns project(lon,lat)->[x,z]
export async function landMap(scene,{box:bx,center,k=1.25,depth=.45,color='#eceeec',res='50m'}){const cs=Math.cos(center[1]*Math.PI/180),PJ=(lo,la)=>[(lo-center[0])*cs*k,-(la-center[1])*k];
 const w=await(await fetch(`/node_modules/world-atlas/land-${res}.json`)).json(),f=topojson.feature(w,w.objects.land),polys=[];(f.features||[f]).forEach(q=>{const g=q.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(p=>polys.push(p[0]))});
 const lm=mat(color),clip=(P,ins,cut)=>{const O=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],A=ins(a),B=ins(b);if(A)O.push(a);if(A!==B)O.push(cut(a,b))});return O},L=(i,v)=>(a,b)=>{const u=(v-a[i])/(b[i]-a[i]);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u)]};
 for(let R of polys){R=clip(R,a=>a[0]>=bx[0],L(0,bx[0]));if(R.length>2)R=clip(R,a=>a[0]<=bx[1],L(0,bx[1]));if(R.length>2)R=clip(R,a=>a[1]>=bx[2],L(1,bx[2]));if(R.length>2)R=clip(R,a=>a[1]<=bx[3],L(1,bx[3]));if(R.length<3)continue;
  const g=new THREE.ExtrudeGeometry(new THREE.Shape(R.map(a=>{const[x,z]=PJ(...a);return new THREE.Vector2(x,-z)})),{depth,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,lm);m.castShadow=m.receiveShadow=true;scene.add(m)}return PJ}
// ---------- flat overlay (drawn after the 3D frame)
const o=document.getElementById('o');export const x=o.getContext('2d');
export const P2=(v,c)=>{const p=v.clone().project(c);return[(p.x+1)/2*W,(1-p.y)/2*H]};   // 3D point -> screen pixels
export const rr=(a,b,w,h,q)=>{x.beginPath();x.roundRect(a,b,w,h,q)};
export function big(txt,y,size,{c='#fff',s=1,a=1,cx=W/2,st=C.ink,lw=.13}={}){if(a<=0||s<=0)return;x.save();x.globalAlpha=a;x.translate(cx,y);x.scale(s,s);x.font=`${size}px AB`;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=size*lw;x.strokeStyle=st;x.strokeText(txt,0,0);x.fillStyle=c;x.fillText(txt,0,0);x.restore()}
export function tag(txt,px,py,{bg=C.ink,c='#fff',s=1,size=40}={}){if(s<=0)return;x.save();x.translate(px,py);x.scale(s,s);x.font=`800 ${size}px DM`;const w=x.measureText(txt).width;x.fillStyle=bg;rr(-w/2-24,-size*.78,w+48,size*1.56,14);x.fill();x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,3);x.restore()}
// widescreen chapters: list=[[start,number,title],...]. A big number slams in at each start, then a small badge stays top left with a progress row
export function chapters(t,list){const i=list.findLastIndex(c=>t>=c[0]);if(i<0)return;const[s,n,title,end]=list[i];if(end&&t>end)return;const u=t-s,k=ss(1.75,2.15,u);
 if(k<1){x.save();x.globalAlpha=1-k;const g=x.createLinearGradient(0,0,1150,0);g.addColorStop(0,'rgba(8,18,32,.86)');g.addColorStop(1,'rgba(8,18,32,0)');x.fillStyle=g;x.fillRect(0,0,1150,H);const p=pop(s,t,.32);x.translate(110,560);x.scale(.7+.3*p,.7+.3*p);x.textAlign='left';x.textBaseline='alphabetic';x.font='430px AB';x.fillStyle=C.hot;x.fillText(n,-14,110);x.font='76px AB';x.fillStyle='#fff';String(title).split('|').forEach((l,j)=>x.fillText(l,0,225+j*84));x.restore()}
 if(k>0){x.save();x.globalAlpha=k;x.font='800 32px DM';const T=String(title).replace('|',' '),w=x.measureText(T).width;x.fillStyle='rgba(12,26,42,.88)';rr(48,44,w+128,66,16);x.fill();x.fillStyle=C.hot;rr(48,44,86,66,16);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';x.font='40px AB';x.fillText(n,91,79);x.textAlign='left';x.font='800 32px DM';x.fillText(T,154,79);
  list.forEach((c,j)=>{x.fillStyle=j<i?'rgba(255,255,255,.75)':j===i?C.hot:'rgba(255,255,255,.28)';rr(48+j*38,122,32,7,3.5);x.fill()});x.restore()}}
let words=[],chunks=[];
function captions(t){const k=chunks.find(c=>t>=c.s&&t<c.e);if(!k)return;const size=WIDE?52:78;x.font=`${size}px AB`;const sp=x.measureText(' ').width*1.05,lines=[[]];let w=0;k.w.forEach(q=>{const m=x.measureText(q[0]).width;if(w+m>(WIDE?1300:850)&&lines[lines.length-1].length){lines.push([]);w=0}lines[lines.length-1].push([q,m]);w+=m+sp});
 const n=pop(k.s,t,.16);x.save();x.translate(WIDE?960:520,WIDE?985:1370);x.scale(.86+.14*n,.86+.14*n);x.lineJoin='round';x.textBaseline='alphabetic';x.textAlign='left';
 lines.forEach((L,i)=>{const tw=L.reduce((a,b)=>a+b[1],0)+sp*(L.length-1);let X=-tw/2;const Y=(i-(lines.length-1)/2)*size*1.12+size*.35;L.forEach(([q,m])=>{const act=t>=q[1]-.03&&t<q[2]+.04;x.lineWidth=WIDE?14:20;x.strokeStyle=C.ink;x.strokeText(q[0],X,Y);x.fillStyle=act?C.glow:'#fff';x.fillText(q[0],X,Y);X+=m+sp})});x.restore()}
// ---------- runner. episode.js calls run({setup,draw,sound})
//  setup(api): async, builds scenes. api.at(id,word,n=0) = second the n-th match of a spoken word starts; api.start(id) = when a line starts (scene cut point); api.dur
//  draw(t): returns {scene,cam,overlay}. sound(): returns [[name,time,gain,pan?],...] and beds [[bed,from,to,gain],...]
export async function run({setup,draw,sound}){const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;
 try{const j=await(await fetch('/ep/timing.json')).json();words=j.words;await Promise.all([document.fonts.load('80px AB'),document.fonts.load('800 40px DM')]);
 let cur=null;words.forEach((w,i)=>{const n=words[i+1];if(!cur)cur={w:[],s:w[1]};cur.w.push(w);const len=cur.w.map(q=>q[0]).join(' ').length;if(!n||n[3]!==w[3]||/[.,:?!]$/.test(w[0])||cur.w.length>=(WIDE?8:4)||len+(n?n[0].length:0)>(WIDE?40:21)){cur.e=w[2]+.05;chunks.push(cur);cur=null}});
 chunks.forEach((k,i)=>{const n=chunks[i+1];if(n)k.e=Math.min(n.s,k.e+.45);else k.e+=.5;k.s-=.03});
 const at=(id,w,n=0)=>{const L=words.filter(q=>q[3]===id&&q[0].toLowerCase().replace(/[^a-z0-9']/g,'')===w.toLowerCase());if(!L[n])throw new Error(`no word "${w}" #${n} in line ${id}: `+words.filter(q=>q[3]===id).map(q=>q[0]).join(' '));return L[n][1]};
 await setup({at,start:id=>j.cues[id][0]-.08,dur:j.dur,renderer:r});
 const frame=t=>{const f=draw(t);r.render(f.scene,f.cam);x.globalAlpha=1;x.drawImage(r.domElement,0,0);f.overlay&&f.overlay();captions(t)};
 window.SOUND=sound?sound():{hits:[],beds:[]};window.DUR=j.dur;window.shot=async(t,q=.93)=>{frame(t);const b=await new Promise(z=>o.toBlob(z,'image/jpeg',q)),a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s)};window.ready=1}
 catch(e){window.err=String(e.stack||e)}}
