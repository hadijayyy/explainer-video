// Hook: krim ber-nomor BPOM di meja rias, isinya merkuri.
import {dunia,THREE,L,cl,u,eo,io,back,getar,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,papan,titik}=W; const a=(b,k)=>w(b,k)-.06;
 const mj=grup(); W.lantai(mj,'#2a2430',14,12); W.dinding(mj,'#3a2f3c',14,6,0,3,-2.2); kotak(4.4,.1,1.6,'#8a5a3c',mj,0,.75,-.6,{r:.03}); kotak(4.2,.6,.06,'#6f452c',mj,0,.42,.14,{r:.02});
 const cm=mesh(new THREE.CircleGeometry(.95,48),M('#8fa3b8',{metalness:.9,roughness:.18}),mj,0,2.0,-2.1); const bk=mesh(new THREE.TorusGeometry(.98,.05,12,60),M('#e9b44c',{metalness:.6,roughness:.3}),mj,0,2.0,-2.08);
 for(let i=0;i<14;i++){const q=i/14*Math.PI*2;const b=bola(.055,M('#fff3cf',{emissive:'#ffcf7a',emissiveIntensity:3}),mj,Math.cos(q)*1.12,2+Math.sin(q)*1.12,-2.04);b.castShadow=false}
 [[-1.25,'#c9727f',.3],[-.92,'#e8c9a0',.42],[1.0,'#7fa7a0',.36],[1.32,'#e8c9a0',.26]].forEach(([x,c,h])=>{sil(.1,.1,h,c,mj,x,.8+h/2,-.85,{m:{roughness:.3}});sil(.05,.05,.1,'#e9b44c',mj,x,.85+h,-.85,{m:{metalness:.6,roughness:.3}})});
 titik('#ffcf8a',9,0,2.6,.9,9,mj); titik('#ffb765',5,-1.6,1.4,.6,6,mj); const mrh=titik('#ff2a1a',0,.9,1.3,.8,6,mj); d(mj);
 // pot krim
 const pt=grup(); const bd=M('#fbf6ee',{roughness:.22}); sil(.26,.25,.27,bd,pt,0,.135,0,{n:48}); const isi=sil(.225,.225,.02,M('#fff1dc',{roughness:.35}),pt,0,.262,0,{n:40}); const ttp=grup(pt,0,.27,0); sil(.27,.27,.12,M('#e0a93f',{metalness:.75,roughness:.25}),ttp,0,.06,0,{n:48});
 const lb=mesh(new THREE.CylinderGeometry(.2615,.2535,.2,40,1,true,-.95,1.9),new THREE.MeshStandardMaterial({roughness:.4,map:W.kanvas(1100,400,(x,H,V)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,H,V);tulis(x,'KRIM MALAM',H/2,130,104,'#7a4a34');rr(x,H/2-330,180,660,140,30,'#1d7f52');tulis(x,'BPOM NA 18•••••••',H/2,272,68,'#fff');})}),pt,0,.135,0); lb.castShadow=false;
 const air=M('#dfe6ee',{metalness:1,roughness:.06}); const kub=mesh(new THREE.SphereGeometry(.21,30,18),air,pt,0,.26,0); const tetes=Array.from({length:11},(_,i)=>{const q=bola(.03+acak(i)*.03,air,pt,0,0,0);q.userData.i=i;return q}); const gn=mesh(new THREE.SphereGeometry(.13,26,16),air,pt,.34,.0,.2); d(pt);
 const O=d(W.orang({baju:'#d98fa0',gaya:'wanita',rambut:'#2a1b17',s:1.0}));for(const q of[-1,1]){const r=W.kaps(.07,.3,M('#2a1b17',{roughness:.7}),O.kp,q*.185,.06,-.03);r.rotation.z=q*.08}
 const letak=(on)=>{pt.position.set(0,.8,-.25);pt.rotation.set(0,0,0);on=!!on;kub.visible=gn.visible=on;tetes.forEach(q=>q.visible=on);ttp.position.set(0,.27,0);ttp.rotation.set(0,0,0);ttp.visible=!on;mrh.intensity=0};
 window.gambar=W.film([
 {a:0,utuh:1,isi:[mj,pt],cahaya:'remang',terang:1.25,jauh:1.0,cam:[.75,1.42,1.95],ke:[.2,1.26,1.35],lihat:[0,1.0,-.25],f:t=>{letak(0);pt.rotation.y=.5-t*.42}},
 {a:a('h2'),utuh:1,isi:[mj,pt],cahaya:'remang',terang:1.2,jauh:1.0,cam:[-.4,1.9,1.55],ke:[-.15,1.65,1.2],lihat:[0,1.1,-.25],f:t=>{letak(1);const s=w('h2','merkuri');const k=u(t,s-.25,.5);mrh.intensity=14*k;kub.scale.set(1,.08+.75*back(k),1);kub.position.y=.25+Math.sin(t*5)*.008;W.goyang=.012*getar(t,s,5,60);
   tetes.forEach((q,i)=>{const m=u(t,s+i*.05,.45+acak(i)*.2),g=i*2.4;q.position.set(Math.cos(g)*(.2+m*.35),.3+Math.sin(m*Math.PI)*.4-m*.26,Math.sin(g)*(.2+m*.35));q.visible=m>0});const m=u(t,s+.05,.6);gn.scale.set(1.5*m+.01,.18*m+.01,1.1*m+.01);gn.position.y=.02}},
 {a:a('h3'),utuh:1,isi:[mj,pt,O],cahaya:'remang',terang:1.35,jauh:1.25,geser:.02,cam:[.7,1.55,2.1],ke:[.35,1.5,1.6],lihat:[0,1.62,-.2],f:t=>{letak(1);const s=w('h3','salah');const k=u(t,s,.25);kub.scale.set(1,.3,1);tetes.forEach(q=>q.visible=false);gn.visible=false;pt.position.set(.55,.8,-.1);O.di(-.12,-.02,.12,.28).kedip(t).napas(t);O.pose({bK:[-1.5-k*.3,0,-.35],sK:-1.75+Math.sin(t*6)*.12*(1-k),bN:[-.5,0,-.3],sN:-.9,kpl:[.04,-.12+Math.sin(t*2)*.05,0]}).muka(k>.5?'kaget':'senyum');mrh.intensity=8*k}},
 {a:a('h4'),utuh:1,isi:[mj,pt],cahaya:'remang',cam:[.4,1.5,1.4],ke:[.2,1.4,1.1],lihat:[0,1,-.2],f:()=>letak(0)}],{});})();
