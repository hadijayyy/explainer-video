// Hook 3D: amplop undangan yang ternyata monster. Semua gerak = fungsi t, dikunci ke kata di kata.json.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), L=(a,b,k)=>a+(b-a)*k;
const u=(t,a,d)=>cl((t-a)/d), eo=k=>1-(1-k)**3, ei=k=>k*k*k, io=k=>k<.5?4*k**3:1-(-2*k+2)**3/2;
const back=k=>k<=0?0:k>=1?1:1+2.9*(k-1)**3+1.9*(k-1)**2;
const acak=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
let R,S,C,K={},monster,flap,mata=[],hp,layar,lctx,ltex,sms=[],koin=[],debu,merah,kunci,cincin,lidah,segel,lampuMulut;
window.siap=(async()=>{
  await document.fonts.load('800 40px BG'); await document.fonts.load('500 40px BG');
  const kata=(await (await fetch('/build/kata.json')).json()).kata; const V0=.3;
  const w=(b,k)=>V0+kata.find(x=>x.baris==b&&x.text.toLowerCase().startsWith(k)).start;
  K={klik:w('h2','klik'),install:w('h3','install'),izin:w('h3b','izin'),sms:w('h4','sms'),otp:w('h4','otp'),baca:w('h4','kebaca'),besok:w('h5','besok'),saldo:w('h5','saldo'),nol:w('h5','nol'),habis:w('p1','soal')};
  R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}); R.setPixelRatio(1); R.setSize(innerWidth,innerHeight,false); document.body.append(R.domElement);
  R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.05;
  S=new THREE.Scene(); S.background=new THREE.Color('#1c0b12'); S.fog=new THREE.Fog('#1c0b12',11,22);
  S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture; S.environmentIntensity=.32;
  C=new THREE.PerspectiveCamera(34,9/16,.1,60);
  kunci=new THREE.SpotLight('#ffe2bd',170,0,.6,.7); kunci.position.set(-4,7,8); kunci.castShadow=true; kunci.shadow.mapSize.set(1024,1024); kunci.shadow.bias=-.0004; kunci.shadow.radius=5; S.add(kunci,kunci.target);
  merah=new THREE.PointLight('#ff2a1c',0,14,1.6); merah.position.set(2.8,1.4,-1.6); S.add(merah);
  const rim=new THREE.PointLight('#ff9c5a',26,16,1.7); rim.position.set(-3.4,2.5,-2.4); S.add(rim);
  const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o});
  const mesh=(g,m,p)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;p&&p.add(x);return x};
  const kanvas=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');f(x,W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  // lantai + dinding lengkung
  const lt=mesh(new THREE.PlaneGeometry(40,40),M('#4a1722',{roughness:.85}),S); lt.rotation.x=-Math.PI/2; lt.position.y=-3.05;
  // HP
  hp=new THREE.Group(); S.add(hp); mesh(new RoundedBoxGeometry(2.7,5.3,.24,6,.12),M('#17181d',{metalness:.7,roughness:.28}),hp);
  const lc=document.createElement('canvas'); lc.width=620; lc.height=1250; lctx=lc.getContext('2d'); ltex=new THREE.CanvasTexture(lc); ltex.colorSpace=THREE.SRGBColorSpace; ltex.anisotropy=8;
  const rs=new THREE.Shape(),a=1.26,b=2.54,r=.24; rs.moveTo(-a+r,-b);rs.lineTo(a-r,-b);rs.quadraticCurveTo(a,-b,a,-b+r);rs.lineTo(a,b-r);rs.quadraticCurveTo(a,b,a-r,b);rs.lineTo(-a+r,b);rs.quadraticCurveTo(-a,b,-a,b-r);rs.lineTo(-a,-b+r);rs.quadraticCurveTo(-a,-b,-a+r,-b);
  const sg=new THREE.ShapeGeometry(rs,8),uv=sg.attributes.uv,ps=sg.attributes.position; for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+a)/(2*a),(ps.getY(i)+b)/(2*b));
  layar=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({map:ltex,toneMapped:false})); layar.position.z=.126; hp.add(layar);
  // amplop-monster
  monster=new THREE.Group(); S.add(monster); const W=3,H=2.05,D=.42;
  const kertas=kanvas(900,615,(x,w,h)=>{x.fillStyle='#f3e6cc';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.fillStyle=`rgba(120,85,40,${acak(i)*.07})`;x.fillRect(acak(i+.3)*w,acak(i+.7)*h,3,1.5)}
    x.strokeStyle='#b98a3c';x.lineWidth=6;x.strokeRect(26,26,w-52,h-52);x.lineWidth=2;x.strokeRect(40,40,w-80,h-80);x.fillStyle='#8a5a1d';x.textAlign='center';x.font='800 62px BG';x.fillText('Rina & Adi',w/2,h-88)});
  const pm=M('#ffffff',{map:kertas,roughness:.72}), dalam=M('#5a0d12',{roughness:.5}), gigi=M('#fff8e8',{roughness:.25});
  const vs=new THREE.Shape(); vs.moveTo(-W/2,-H/2);vs.lineTo(W/2,-H/2);vs.lineTo(W/2,H/2);vs.lineTo(0,-.12);vs.lineTo(-W/2,H/2);vs.closePath();
  const petaUV=g=>{const p=g.attributes.position,q=g.attributes.uv;for(let i=0;i<p.count;i++)q.setXY(i,(p.getX(i)+W/2)/W,(p.getY(i)+H/2)/H);return g};
  const dep=mesh(petaUV(new THREE.ExtrudeGeometry(vs,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3})),pm,monster); dep.position.z=D/2-.05;
  mesh(new RoundedBoxGeometry(W+.04,H+.04,.08,3,.03),M('#e6d3ae'),monster).position.z=-D/2;
  const isi=mesh(new THREE.PlaneGeometry(W-.06,H-.06),dalam,monster); isi.position.z=-D/2+.05;
  for(const s of[-1,1]) mesh(new THREE.BoxGeometry(.05,H,D),M('#e6d3ae'),monster).position.set(s*W/2,0,0); mesh(new THREE.BoxGeometry(W,.05,D),M('#e6d3ae'),monster).position.y=-H/2;
  for(const s of[-1,1])for(let i=0;i<6;i++){const k=(i+.75)/6.6,g=mesh(new THREE.ConeGeometry(.105,.34,4),gigi,monster);g.position.set(s*L(W/2,0,k),L(H/2,-.12,k)+.12,D/2-.03);g.rotation.z=s*.38;g.userData.gigi=1;g.scale.setScalar(.001)}
  flap=new THREE.Group(); flap.position.set(0,H/2,D/2+.03); monster.add(flap);
  const fs=new THREE.Shape(); fs.moveTo(-W/2,0);fs.lineTo(W/2,0);fs.lineTo(.12,-1.24);fs.quadraticCurveTo(0,-1.34,-.12,-1.24);fs.closePath();
  const fl=mesh(petaUV(new THREE.ExtrudeGeometry(fs,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3})),[M('#f0dfbd',{roughness:.7}),M('#c99a47',{roughness:.45,metalness:.35})],flap); fl.position.z=.02;
  const fd=mesh(new THREE.ShapeGeometry(fs),new THREE.MeshStandardMaterial({color:'#7c1218',side:2,roughness:.5}),flap); fd.scale.set(.93,.93,1); fd.position.set(0,-.03,-.012);
  mesh(new THREE.BoxGeometry(W-.1,.16,D-.06),M('#7c1218',{roughness:.5}),monster).position.set(0,H/2-.07,0);
  segel=new THREE.Group(); segel.position.set(0,-1.16,.1); flap.add(segel); const lil=M('#b81d1d',{roughness:.3}); const sc=mesh(new THREE.CylinderGeometry(.34,.37,.12,28),lil,segel); sc.rotation.x=Math.PI/2;
  const hs=new THREE.Shape(); hs.moveTo(0,-.17);hs.bezierCurveTo(-.3,.05,-.16,.24,0,.1);hs.bezierCurveTo(.16,.24,.3,.05,0,-.17); mesh(new THREE.ExtrudeGeometry(hs,{depth:.03,bevelSize:.015,bevelThickness:.015}),M('#e0483a',{roughness:.3}),segel).position.z=.06;
  for(const s of[-1,1]){const g=new THREE.Group(); g.position.set(s*.62,H/2+.12,D/2+.08); mesh(new THREE.SphereGeometry(.4,32,24),M('#fffdf4',{roughness:.15}),g); const p=new THREE.Group(); g.add(p); const ir=mesh(new THREE.SphereGeometry(.2,24,16),M('#e0251b',{roughness:.2,emissive:'#7a0800'}),p); ir.position.z=.27; ir.scale.z=.7; const pu=mesh(new THREE.SphereGeometry(.105,20,14),M('#120305',{roughness:.1}),p); pu.position.z=.4; pu.scale.set(.6,1.25,.5);
    const al=mesh(new THREE.BoxGeometry(.78,.17,.2),M('#8a5a1d'),g); al.position.set(0,.33,.2); al.rotation.z=s*.42; g.scale.setScalar(.001); g.userData.p=p; monster.add(g); mata.push(g)}
  const lk=new THREE.CatmullRomCurve3([[0,-.5,0],[0,-.1,.14],[.05,.12,.42],[.1,-.12,.68],[.12,-.42,.74]].map(p=>new THREE.Vector3(...p))); lidah=mesh(new THREE.TubeGeometry(lk,24,.17,12),M('#e8505a',{roughness:.3}),monster); mesh(new THREE.SphereGeometry(.17,16,12),lidah.material,lidah).position.set(.12,-.42,.74); lidah.scale.setScalar(.001);
  lampuMulut=new THREE.PointLight('#ff3a20',0,5,1.5); lampuMulut.position.set(0,.4,.1); monster.add(lampuMulut);
  // SMS + OTP
  const gel=(tx,w,h,bg,fg,fz)=>{const g=mesh(new RoundedBoxGeometry(w,h,.12,5,.06),M(bg,{roughness:.4}),S); const p=new THREE.Mesh(new THREE.PlaneGeometry(w*.94,h*.9),new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,map:kanvas(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`800 ${fz}px BG`;x.fillText(tx,W/2,H/2)})})); p.position.z=.063; g.add(p); return g};
  for(let i=0;i<7;i++){const m=gel('SMS',1.15,.56,i%2?'#2f8f6b':'#f4f1ea',i%2?'#ffffff':'#1f1a17',170);m.userData={a:K.sms-.12+i*.2,x:(acak(i)-.5)*1.7,y:-1.5+acak(i+9)*1.2,o:0};sms.push(m)}
  const o=gel('OTP  ••••••',2.5,.78,'#ffcf3f','#1f1a17',92); o.userData={a:K.otp-.05,x:0,y:-.9,o:1}; sms.push(o);
  const em=M('#ffc638',{metalness:.85,roughness:.25}); for(let i=0;i<34;i++){const c=mesh(new THREE.CylinderGeometry(.24,.24,.07,28),em,S); c.userData={a:K.besok-.02+i*.012,x:(acak(i+40)-.5)*2,y:-2.3+acak(i+60)*1.1}; koin.push(c)}
  cincin=[0,1].map(i=>{const c=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:'#ffe9c7',transparent:true,toneMapped:false,depthTest:false}));S.add(c);return c});
  debu=new THREE.InstancedMesh(new THREE.PlaneGeometry(.1,.07),new THREE.MeshStandardMaterial({color:'#e5b65b',metalness:.7,roughness:.3,side:2}),90); S.add(debu);
})();
function rr(x,X,Y,W,H,r,c){x.fillStyle=c;x.beginPath();x.roundRect(X,Y,W,H,r);x.fill()}
function gambarLayar(t){const x=lctx,W=620,H=1250; const T=(s,X,Y,z,c,b=800,al='left')=>{x.fillStyle=c;x.font=`${b} ${z}px BG`;x.textAlign=al;x.fillText(s,X,Y)};
  if(t<K.install-.05){x.fillStyle='#e9e2d6';x.fillRect(0,0,W,H);rr(x,0,0,W,170,0,'#24544a');rr(x,36,70,74,74,37,'#d9a441');T('Tante Ida',134,122,44,'#fff');rr(x,34,680,556,170,26,'#fff');rr(x,58,711,108,108,18,'#b81d1d');T('Undangan_Nikah',184,758,41,'#1f1a17');T('.apk',184,816,54,'#b81d1d');rr(x,34,1050,430,100,26,'#fff');T('Dateng ya!',64,1114,44,'#1f1a17',500)}
  else if(t<K.izin+.45){x.fillStyle='#2a2430';x.fillRect(0,0,W,H);rr(x,40,560,540,580,44,'#fbf7ef');const iz=t>=K.izin-.42;
    if(!iz){const k=u(t,K.install-.02,.55);T('Menginstal…',310,755,62,'#1f1a17',800,'center');rr(x,100,800,420,40,20,'#e3d8c4');rr(x,100,800,Math.max(40,420*k),40,20,'#b81d1d')}
    else{T('Izinkan Undangan',310,676,50,'#1f1a17',800,'center');T('membaca SMS?',310,734,50,'#1f1a17',800,'center');rr(x,90,776,440,110,55,t>=K.izin?'#b81d1d':'#24544a');T('Izinkan',310,848,52,'#fff',800,'center');T('Jangan izinkan',310,1090,40,'#8b8070',500,'center')}}
  else if(t<K.besok-.1){x.fillStyle='#e9e2d6';x.fillRect(0,0,W,H);rr(x,0,0,W,170,0,'#1f1a17');T('Pesan',44,122,52,'#fff');for(let i=0;i<6;i++){const g=u(t,K.sms+i*.2,.2);x.globalAlpha=1-g*.85;rr(x,34,210+i*165,552,140,26,'#fff');rr(x,60,240+i*165,80,80,40,'#cbbfa9');rr(x,164,250+i*165,260,24,12,'#8b8070');rr(x,164,292+i*165,360,18,9,'#d8cdb9');x.globalAlpha=1}}
  else{const n=t>=K.nol-.04;x.fillStyle=n?'#b81d1d':'#17453b';x.fillRect(0,0,W,H);T('Saldo kamu',310,690,58,'#ffffffcc',500,'center');if(n)T('Rp 0',310,895,210*L(1.35,1,eo(u(t,K.nol-.04,.25))),'#fff',800,'center');else{T('Rp',110,840,70,'#fff');for(let i=0;i<5;i++){const s=L(1,.12,cl(u(t,K.besok+i*.12,.6)));rr(x,215+i*68,780+(1-s)*35,52,70*s,10,'#fff')}}}
  ltex.needsUpdate=true}
const v=new THREE.Vector3(),ma=new THREE.Matrix4(),qq=new THREE.Quaternion(),ee=new THREE.Euler();
const pd0=t=>io(u(t,K.besok-.1,.8));
window.gambar=t=>{
  gambarLayar(t); const buka=back(u(t,K.izin-.02,.42)), tegang=u(t,K.install,K.izin-K.install)*(1-u(t,K.izin,.1)), nol=u(t,K.nol-.05,.3);
  // amplop masuk: dari dekat kamera, muter, mendarat
  const m=eo(u(t,-.25,.95)), pantul=Math.exp(-Math.max(0,t-.62)*5)*Math.sin(Math.max(0,t-.62)*17)*.12; const kunyah=t>K.sms?Math.sin((t-K.sms)*15)*.06*(1-u(t,K.nol,.3)):0;
  const klik=Math.exp(-Math.max(0,t-K.klik)*9)*(t>=K.klik?1:0);
  monster.position.set(L(.9,0,m),L(2.2,.55,m)+pantul+Math.sin(t*2.1)*.04+buka*.3+pd0(t)*.45,L(5.4,1.05,m)-klik*.25); const g=tegang*.045;
  monster.rotation.set(L(-.9,-.04,m)-klik*.1,L(2.4,-.1,m)+Math.sin(t*1.3)*.07,L(-.8,.05,m)+Math.sin(t*47)*g); const sk=L(.75,1,m)*(1+buka*.12-klik*.06);
  monster.scale.set(sk*(1-kunyah),sk*(1+kunyah),sk);
  flap.rotation.x=-(tegang*.16*(1+.4*Math.sin(t*38))+buka*(2.62+kunyah*2.4)); const s=Math.max(.001,buka);
  monster.traverse(o=>{if(o.userData.gigi)o.scale.setScalar(s)}); lidah.scale.setScalar(Math.max(.001,back(u(t,K.izin+.12,.4)))); lidah.rotation.x=Math.sin(t*7)*.12;
  const lihat=t>K.besok-.15?u(t,K.besok-.15,.3):0; mata.forEach((e,i)=>{const p=back(u(t,K.izin+.05+i*.06,.36)); const kedip=1-.9*Math.max(0,1-Math.abs(t-K.baca-.1)/.09); e.scale.set(Math.max(.001,p),Math.max(.001,p*kedip*(1-nol*.45)),Math.max(.001,p)); e.userData.p.rotation.set(.25+lihat*.3+Math.sin(t*3)*.05,Math.sin(t*2.6)*.28*(1-nol),0)});
  lampuMulut.intensity=tegang*8+buka*20; merah.intensity=tegang*30+buka*95; kunci.intensity=L(210,130,buka);
  S.background.set('#1c0b12').lerp(new THREE.Color('#3a0a10'),buka*.8+nol*.2); S.fog.color.copy(S.background);
  hp.position.set(0,-.55,-.45); hp.rotation.set(-.12,.1+Math.sin(t*.9)*.05,-.04);
  const mulut=v.set(0,.35,.2).applyMatrix4((monster.updateMatrixWorld(),monster.matrixWorld)).clone();
  const terbang=(o,d,spin)=>{const k=u(t,o.userData.a,d); o.visible=k>0&&k<1; if(!o.visible)return; const e=o.userData.o?io(k):ei(k)*.7+k*.3; const sx=o.userData.x,sy=o.userData.y; o.position.set(L(sx,mulut.x,e)+Math.sin(k*Math.PI)*sx*.5,L(sy,mulut.y,e)+Math.sin(k*Math.PI)*.25,L(-.1,mulut.z,e)+Math.sin(k*Math.PI)*(o.userData.o?2.3:1.7)); const z=back(cl(k*5))*(1-ei(cl((k-.72)/.28))*.8); o.scale.setScalar(Math.max(.001,z)); spin(k)};
  sms.forEach((o,i)=>terbang(o,o.userData.o?1.05:.85,k=>o.rotation.set(-.2+k*.7,(o.userData.o?0:(acak(i)-.5))*1.4*k,(acak(i+3)-.5)*.7*k)));
  koin.forEach((o,i)=>terbang(o,.62,k=>o.rotation.set(1.3+k*7+i,k*4,i)));
  cincin.forEach((c,i)=>{const k=u(t,K.klik+i*.1,.5);c.visible=k>0&&k<1;c.position.set(0,.15,2.1);c.scale.setScalar(.3+eo(k)*1.9);c.material.opacity=1-k});
  for(let i=0;i<90;i++){const a=acak(i),b=acak(i+200),c=acak(i+400); let y=((b*9-t*(.35+a*.4))%9+9)%9-3; ma.compose(v.set((a-.5)*9+Math.sin(t+i)*.2,y,(c-.6)*7),qq.setFromEuler(ee.set(t*2*a+i,t*1.7*b,i)),new THREE.Vector3(1,1,1)); debu.setMatrixAt(i,ma)} debu.instanceMatrix.needsUpdate=true;
  // kamera
  const gc=(a,d,f)=>{const k=t-a;return k<0?0:Math.exp(-k*d)*Math.sin(k*f)}; const ge=gc(K.izin,6,50)*.16+gc(K.nol,7,46)*.14+gc(.5,8,40)*.05;
  const pd=io(u(t,K.besok-.1,.8)), da=io(u(t,K.klik-.1,1.1));
  C.position.set(L(-.9,.5,da)*(1-pd)+Math.sin(t*.6)*.15+ge,L(.7,.2,da)-pd*.35+ge*.6,L(12.2,11.4,da)+buka*1.9-pd*.9-u(t,K.sms,3)*.5*(1-pd)); C.lookAt(ge*.5,L(.45,.42,buka)-pd*.25,0); C.rotation.z+=ge*.25; R.render(S,C)};
