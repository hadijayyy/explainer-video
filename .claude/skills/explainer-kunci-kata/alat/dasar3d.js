// Dasar hook 3D: renderer, cahaya, bahan, dan fungsi gerak. Semua gerak harus fungsi murni dari t.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {sidik} from '/alat/sidik.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE,RoundedBoxGeometry};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), L=(a,b,k)=>a+(b-a)*k, u=(t,a,d)=>cl((t-a)/d), eo=k=>1-(1-k)**3, ei=k=>k*k*k, io=k=>k<.5?4*k**3:1-(-2*k+2)**3/2;
export const back=k=>k<=0?0:k>=1?1:1+2.9*(k-1)**3+1.9*(k-1)**2, acak=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
export const jatuh=k=>{const n=7.5625,d=2.75;return k<1/d?n*k*k:k<2/d?n*(k-=1.5/d)*k+.75:k<2.5/d?n*(k-=2.25/d)*k+.9375:n*(k-=2.625/d)*k+.984375};
export const getar=(t,a,d=7,f=46)=>{const k=t-a;return k<0?0:Math.exp(-k*d)*Math.sin(k*f)};
export async function mulai({latar='#101820',fov=34,env=.35,kabut=[12,26]}={}){
  await document.fonts.load('800 40px BG'); await document.fonts.load('500 40px BG');
  const kata=(await (await fetch('/build/kata.json')).json()).kata, V0=.3; window.kataMulai=kata.map(x=>V0+x.start); const w=(b,k)=>{const [q,no]=(k??'').split(':'),x=kata.filter(x=>x.baris==b&&x.text.toLowerCase().replace(/[^a-z0-9-]/g,'').startsWith(q))[(no??1)-1];if(!x)throw Error(`kata ${b} ${k}`);return V0+x.start};
  const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}); R.setPixelRatio(1); R.setSize(innerWidth,innerHeight,false); document.body.append(R.domElement);
  R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.toneMapping=THREE.ACESFilmicToneMapping;
  const S=new THREE.Scene(); S.background=new THREE.Color(latar); S.fog=new THREE.Fog(latar,...kabut); S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture; S.environmentIntensity=env;
  const C=new THREE.PerspectiveCamera(fov,9/16,.1,80);
  const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o});
  const mesh=(g,m,p=S,x=0,y=0,z=0)=>{const a=new THREE.Mesh(g,m);a.castShadow=a.receiveShadow=true;a.position.set(x,y,z);p.add(a);return a};
  const kotak=(W,H,D,c,p,x,y,z,o={})=>mesh(new RoundedBoxGeometry(W,H,D,4,Math.min(o.r??.05,W/2.1,H/2.1,D/2.1)),c.isMaterial?c:M(c,o.m),p,x,y,z);
  const grup=(p=S,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
  const kanvas=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');f(x,W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  const stiker=(W,H,px,f,p,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:kanvas(px,Math.round(px*H/W),f),transparent:true,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m};
  const spot=(c,i,x,y,z,o={})=>{const l=new THREE.SpotLight(c,i,0,o.sudut??.6,.7);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0005;l.shadow.radius=5;S.add(l,l.target);return l};
  const titik=(c,i,x,y,z,j=14,p=S)=>{const l=new THREE.PointLight(c,i,j,1.6);l.position.set(x,y,z);p.add(l);return l};
  // window.sidikFrame(t): sidik jari frame tanpa menggambar. Shot foto tidak memanggil render, sidiknya 'kosong'.
  const gambarAsli=R.render.bind(R); let hanyaSidik=false,hasil; R.render=(s,c)=>{if(hanyaSidik){hasil=sidik(s,c,R);window.__kam=c.position.toArray()}else gambarAsli(s,c)};
  window.sidikFrame=t=>{hanyaSidik=true;hasil='kosong';try{window.gambar(t)}finally{hanyaSidik=false}return hasil};
  return {R,S,C,M,mesh,kotak,grup,kanvas,stiker,spot,titik,w};
}
export const rr=(x,X,Y,W,H,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,W,H,r);x.fill()};
export const tulis=(x,s,X,Y,z,c,b=800,al='center')=>{x.fillStyle=c;x.font=`${b} ${z}px BG`;x.textAlign=al;x.fillText(s,X,Y)};
