// Rem matic blong di turunan.
import {dunia,THREE,L,cl,u,eo,io,back,getar,jatuh,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,pijar,papan}=W; const a=(b,k)=>w(b,k)-.06, MR=.13;
 // turunan: seluruh jalan dan motor dimiringkan
 const tr=grup();const jl=W.jalan({p:tr,lebar:6});tr.rotation.x=MR;const m=W.motor({p:tr,warna:'#2f6d7a'});const N=W.ryan({helm:'#e8ac3a'});W.naik(N,m);d(tr);
 const rel=grup(tr);for(const q of[-1,1]){kotak(.08,.26,90,M('#cfd5d9',{metalness:.6,roughness:.4}),rel,q*3.5,.6,-10,{r:.02})}
 const jalur=grup(tr,2.7,0,0);const kr1=mesh(new THREE.PlaneGeometry(3.2,16),M('#d9b777',{roughness:1}),jalur,1.4,.012,6);kr1.rotation.x=-Math.PI/2;for(let i=0;i<9;i++)kotak(.72,.3,.42,['#e8e0c8','#d8cdae'][i%2],jalur,.4+(i%3)*.8,.16+Math.floor(i/3)*.3,12,{r:.12});const pl=grup(jalur,-.35,0,2.4);sil(.04,.04,2.0,'#8b9198',pl,0,1,0);papan(1.25,.72,600,(x,H,V)=>{rr(x,0,0,H,V,26,'#22a861');tulis(x,'JALUR',H/2,V*.42,120,'#fff');tulis(x,'PENYELAMAT',H/2,V*.8,74,'#fff')},pl,0,2.0,-.07,Math.PI);
 const st=d(W.studio('#27474f'));const cak=grup();const cr=grup(cak);const mc=M('#c4cad0',{metalness:.8,roughness:.3});sil(.62,.62,.05,mc,cr,0,0,0,{r:[Math.PI/2,0,0],n:48});sil(.2,.2,.09,'#33383d',cr,0,0,0,{r:[Math.PI/2,0,0]});for(let i=0;i<18;i++){const r=.32+(i%3)*.1,q=i/18*6.283;sil(.028,.028,.056,'#23282c',cr,Math.cos(q)*r,Math.sin(q)*r,0,{r:[Math.PI/2,0,0]})}const kal=kotak(.34,.5,.22,'#c23a2b',cak,.55,.18,0,{r:.06});d(cak);
 const as=grup(),aw=W.awan(12,as,'#e8e8e8',.13);d(as);
 // selang minyak tembus pandang
 const sel=grup();const kc=new THREE.MeshStandardMaterial({color:'#bfe3ee',transparent:true,opacity:.28,roughness:.1,depthWrite:false});W.pipa([[-1.1,.25,0],[-.4,.32,0],[.4,-.12,0],[1.1,-.02,0]],.24,kc,sel);const mn=W.pipa([[-1.1,.25,0],[-.4,.32,0],[.4,-.12,0],[1.1,-.02,0]],.19,M('#e0a02c',{transparent:true,opacity:.75,roughness:.25}),sel);const gb=Array.from({length:16},()=>bola(.07,new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.9,roughness:.05}),sel,0,0,0));d(sel);
 const kur=new THREE.CatmullRomCurve3([[-1.1,.25,0],[-.4,.32,0],[.4,-.12,0],[1.1,-.02,0]].map(q=>new THREE.Vector3(...q)));
 // setang dekat
 const sg=grup();const bt=sil(.03,.03,1.3,M('#8b9198',{metalness:.7,roughness:.3}),sg,0,0,0,{r:[0,0,Math.PI/2]});const gp=sil(.055,.055,.42,'#1d2023',sg,-.45,0,0,{r:[0,0,Math.PI/2]});for(let i=0;i<9;i++)sil(.058,.058,.012,'#3a4046',sg,-.62+i*.042,0,0,{r:[0,0,Math.PI/2]});const tuas=grup(sg,-.2,-.02,.1);kotak(.46,.035,.06,M('#c4cad0',{metalness:.7,roughness:.3}),tuas,-.23,0,.05,{r:.015});const tgn=grup(sg,-.45,0,0);const mk=M('#d9a06f',{roughness:.55});W.kaps(.07,.4,mk,tgn,.02,-.12,-.3).rotation.x=1.15;bola(.1,mk,tgn,0,.03,-.02,[1.3,.75,1]);const jr=[0,1,2,3].map(i=>{const q=W.kaps(.027,.1,mk,tgn,-.11+i*.07,.045,.08);q.rotation.x=1.2;return q});const pnh=mesh(new THREE.TorusGeometry(.17,.022,10,30,4.4),M('#22a861',{emissive:'#22a861',emissiveIntensity:.6}),sg,-.72,0,0);pnh.rotation.y=Math.PI/2;const uj=mesh(new THREE.ConeGeometry(.055,.11,14),M('#22a861',{emissive:'#22a861',emissiveIntensity:.6}),sg,-.72,0,0);sg.rotation.y=Math.PI;d(sg);
 const jd=d(W.jalan({lebar:6})),bk=d(W.bengkel()),A=d(W.ryan()),mek=d(W.orang({baju:'#2f6d7a',s:1.02})),m2=d(W.motor({warna:'#2f6d7a'}));
 const maju=(t,v,o={})=>{jl.maju(t*v);m.di(o.x??0,Math.abs(Math.sin(t*31))*.006,0,o.ry??0).putar(t*v/.28);m.g.rotation.z=o.rz??0;jalur.visible=!!o.jalur;rel.visible=!o.jalur;N.g.visible=true;N.muka(o.muka??'kaget');N.kp.rotation.set(0,o.kpl??0,0)};
 const T={isi:[tr],cahaya:'siang'}, ST={cahaya:'studio'};
 const rem=(k)=>{m.st.tuasK.rotation.x=m.st.tuasN.rotation.x=k*.5};
 const panas=(t,k)=>{mc.emissive.set('#ff3b16');mc.emissiveIntensity=k*1.6;kal.material.emissive.set('#ff2a10');kal.material.emissiveIntensity=k*.7;cr.rotation.z=-t*9};
 window.gambar=W.film([
 {a:0,...T,cam:[1.9,1.9,4.2],ke:[1.5,1.7,3.4],lihat:[0,.95,0],f:t=>{maju(t,9,{muka:'datar'})}},
 {a:a('h1','puncak'),...T,cam:[-1.5,1.6,2.4],ke:[-1.1,1.5,1.9],lihat:[0,1.15,0],f:t=>{maju(t,10,{muka:t>w('h1','tarik')?'kaget':'datar'})}},
 {a:a('h1','kosong')-.12,isi:[sg,st],...ST,cam:[.4,1.1,2.0],ke:[.35,1.0,1.7],lihat:[.4,.85,0],f:(t,k,dt)=>{sg.position.set(0,.9,0);const q=Math.abs(Math.sin(dt*9));tuas.rotation.y=-q*.32;pnh.visible=uj.visible=false}},
 {a:a('h2'),...T,jauh:1.6,cam:[.9,1.1,-3.8],ke:[.6,1.3,-3.0],lihat:[0,.9,.6],f:t=>{maju(t,12);W.goyang=.012}},
 {a:a('h3'),foto:1},
 {a:a('a1'),...T,cam:[1.9,.8,1.7],ke:[1.6,.7,1.3],lihat:[0,.5,.45],f:t=>{maju(t,8,{muka:'datar'});rem(1);pijar(m.rd.b,.0)}},
 {a:a('a1','remnya'),isi:[st,cak,as],...ST,jauh:1.9,cam:[.8,1.15,2.5],ke:[.5,1.1,2.1],lihat:[.1,1.0,0],f:(t,k)=>{cak.position.set(0,1,0);panas(t,.25+k*.75);W.asap(aw,t,w('a1','remnya')-1,.2,1.35,.1,{naik:1.0,sebar:.7,kuat:.4*k+.1})}},
 {a:a('a2'),isi:[st,sel],...ST,jauh:2,cam:[.4,1.15,2.6],ke:[.1,1.05,2.2],lihat:[0,1.0,0],f:(t,k,dt)=>{sel.position.set(0,.95,0);const n=u(t,w('a2','mendidih'),1.1);gb.forEach((q,i)=>{const p=kur.getPoint(.06+((i*.618)%1)*.88);const s=cl(n*3-i*.12);q.visible=s>0;q.scale.setScalar((.35+acak(i)*.75)*s*(1+Math.sin(t*9+i)*.08));q.position.set(p.x+Math.sin(t*3+i)*.03,p.y+(acak(i+5)-.35)*.12+Math.sin(t*7+i*2)*.02,p.z+(acak(i+9)-.5)*.14)})}},
 {a:a('a2','lo'),isi:[sg,st],...ST,cam:[.3,1.15,1.9],ke:[.45,1.0,1.6],lihat:[.4,.85,0],f:(t,k,dt)=>{sg.position.set(0,.9,0);tuas.rotation.y=-Math.abs(Math.sin(dt*6))*.34;pnh.visible=uj.visible=false}},
 {a:a('b0'),...T,cam:[0,2.6,-4.6],ke:[0,2.1,-3.6],lihat:[0,.9,1.5],f:t=>{maju(t,13);W.goyang=.012}},
 {a:a('b1'),...T,jauh:2.4,cam:[.7,1.4,2.6],ke:[.4,1.3,2.0],lihat:[0,1.0,.2],f:t=>{maju(t,12);const q=Math.sin(t*40)>0;m.lampu.material.emissiveIntensity=q?3:.6}},
 {a:a('b2'),...T,jauh:1.7,cam:[0,3.4,-4.4],ke:[0,3.0,-3.8],lihat:[0,.5,1.6],f:(t,k,dt)=>{const s=Math.sin(dt*2.6);maju(t,12-k*4,{x:s*1.25,ry:Math.cos(dt*2.6)*.42,rz:-Math.cos(dt*2.6)*.22})}},
 {a:a('b3'),isi:[sg,st],...ST,cam:[.8,1.25,1.9],ke:[.7,1.1,1.6],lihat:[.45,.9,0],f:(t,k,dt)=>{sg.position.set(0,.9,0);tuas.rotation.y=0;const q=u(t,w('b3','putar'),.5);pnh.visible=uj.visible=true;pnh.rotation.set(-q*.8,Math.PI/2,0,'YXZ');uj.position.set(-.72,.17*Math.sin(.4-q*.8),.17*Math.cos(.4-q*.8));uj.rotation.x=2.8;jr.forEach(j=>j.rotation.x=1.2+q*.45)}},
 {a:a('b3','biar'),...T,jauh:2.2,cam:[-1.8,1.3,2.8],ke:[-1.5,1.2,2.3],lihat:[0,.85,0],f:t=>{maju(t,6,{muka:'datar'});m.tembus(.3);pijar(m.mesin,.6+Math.sin(t*9)*.25,'#19c465')}},
 {a:a('b4'),utuh:1,...T,jauh:1.7,cam:[-1.3,2.6,-4.4],ke:[-.6,2.2,-3.6],lihat:[.8,.7,2.2],f:(t,k,dt)=>{maju(t,0,{jalur:1,x:io(k)*1.9,ry:.5*Math.sin(k*3.1)});jalur.position.z=5-k*5;jl.maju(dt*5)}},
 {a:a('c1'),isi:[jl,A,m2],cam:[1.3,1.5,3.6],ke:[1.0,1.45,3.0],lihat:[.05,.95,0],f:t=>{}},
 {a:a('c1','terus'),isi:[bk,m2,mek],cahaya:'dalam',cam:[1.3,1.4,3.6],ke:[1.0,1.3,3.1],lihat:[0,.85,0],f:t=>{m2.di(.25,0,0,-.7);mek.di(-.55,0,.35,.9).pose({bK:[-.95,0,.1],bN:[-.95,0,-.1],sK:-.5,sN:-.5,bdn:[.35,0,0],kpl:[.2,0,0]}).muka('datar').kedip(t)}},
 {a:a('d1'),isi:[sg,st],...ST,cam:[.8,1.25,1.9],ke:[.65,1.1,1.6],lihat:[.45,.9,0],f:(t)=>{sg.position.set(0,.9,0);tuas.rotation.y=0;const q=u(t,w('d1','nutup'),.4);pnh.visible=uj.visible=false;jr.forEach(j=>j.rotation.x=1.6-q*.7)}},
 {a:a('d2'),...T,jauh:2.3,cam:[1.7,1.1,2.4],ke:[1.4,.95,1.9],lihat:[.05,.7,-.1],f:t=>{maju(t,10+(t-w('d2'))*1.5);m.tembus(.25);for(const b of['cvt','mesin'])pijar(m.bag[b],.6+Math.sin(t*10)*.3,'#ff2a14')}},
 {a:a('d2','motor'),...T,jauh:1.7,cam:[.4,1.5,-3.6],ke:[.2,1.3,-2.9],lihat:[0,.8,1],f:t=>{maju(t,14);W.goyang=.014}},
 {a:a('d3'),isi:[sg,st],...ST,cam:[.8,1.25,1.9],ke:[.65,1.1,1.6],lihat:[.45,.9,0],f:(t)=>{sg.position.set(0,.9,0);tuas.rotation.y=0;const q=u(t,w('d3','buka'),.4);pnh.visible=uj.visible=true;pnh.rotation.set(-q*.8,Math.PI/2,0,'YXZ');uj.position.set(-.72,.17*Math.sin(.4-q*.8),.17*Math.cos(.4-q*.8));uj.rotation.x=2.8;jr.forEach(j=>j.rotation.x=1.2+q*.45)}},
 {a:a('d3','terus'),...T,jauh:2.5,cam:[1.9,1.0,1.8],ke:[1.7,.9,1.5],lihat:[0,.5,0],f:(t,k,dt)=>{maju(t,5,{muka:'senyum'});const g=Math.floor(dt/.45)%2;pijar(g?m.rb.b:m.rd.b,.9,'#19c465')}},
 {a:a('z1'),foto:1}].map(s=>{if(s.isi&&s.isi[0]===jl){s.isi=[jd,A,m2];s.f=t=>{m2.di(.4,0,0,-.5);A.di(-.5,0,.2,.35).pose({bK:[-.4,0,.15],bN:[0,0,-.12],kpl:[.1,.1,0]}).muka('datar').kedip(t).napas(t);jd.maju(2)}}return s}),{geser:-.08});
})();
