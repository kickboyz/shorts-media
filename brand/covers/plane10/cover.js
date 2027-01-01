let lv0,cb0;
run({async setup(){lv0=LAV();cb0=CAB()},draw(t){lv0.upd({t:2.2,open:1,cp:V3(.13,1.13,.3),cr:2.35,lit:1});lv0.sun.intensity=3.1;
look(cam,V3(1.2,1.46,.86),V3(0,1.34,.44),40);cam.setViewOffset(W,H,-330,0,W,H);return{scene:lv0.scene,cam,overlay(){
const g=x.createLinearGradient(0,0,1250,0);g.addColorStop(0,'rgba(8,18,32,.97)');g.addColorStop(.55,'rgba(8,18,32,.86)');g.addColorStop(1,'rgba(8,18,32,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
const T=(s,y,z,c)=>{x.font=`${z}px AB`;x.textAlign='left';x.lineJoin='round';x.lineWidth=z*.12;x.strokeStyle='#081220';x.strokeText(s,70,y);x.fillStyle=c;x.fillText(s,70,y)};
T('REQUIRED',420,182,'#fff');T('BY LAW',630,182,C.glow);
x.save();x.strokeStyle=C.hot;x.lineCap='round';x.lineWidth=34;x.beginPath();x.moveTo(840,850);x.quadraticCurveTo(960,930,1090,870);x.stroke();x.fillStyle=C.hot;x.beginPath();x.moveTo(1175,815);x.lineTo(1058,820);x.lineTo(1120,930);x.closePath();x.fill();x.restore()}}},sound:()=>({hits:[],beds:[]})});
