// Rumah kosong, tagihan air naik: toilet bocor diam-diam.
import {dunia,THREE,L,cl,u,eo,io,back,getar,jatuh,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,papan,app,barisApp,pipa}=W; const a=(b,k)=>w(b,k)-.06, D='dalam',PI=Math.PI;
 const rm=d(W.rumah()),dp=d(W.dapur()),st=d(W.studio('#27474f')),A=d(W.ryan()),T=d(W.orang({baju:'#2f6d7a',celana:'#33424d',rompi:'#e8ac3a',s:1.02})),h=d(W.hp(.95));
 const kop=grup();kotak(.42,.62,.24,'#c8505a',kop,0,.36,0,{r:.06});kotak(.2,.03,.03,'#20242a',kop,0,.86,0,{r:.01});for(const q of[-1,1]){kotak(.025,.22,.025,'#8b9198',kop,q*.09,.76,0,{r:.01});sil(.045,.045,.04,'#20242a',kop,q*.15,.045,0,{r:[0,0,PI/2]})}d(kop);
 // kamar mandi
 const km=grup();W.lantai(km,'#7fa3a8',8,8,'#678a90');const ub=(W0,H0,x,y,z,ry)=>{const t=new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#7fbdb8';x.fillRect(0,0,256,256);x.strokeStyle='#a9d8d3';x.lineWidth=8;x.strokeRect(0,0,256,256);return c})());t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(W0/.4,H0/.4);const q=mesh(new THREE.PlaneGeometry(W0,H0),new THREE.MeshStandardMaterial({map:t,roughness:.35}),km,x,y,z);q.rotation.y=ry};ub(8,3.6,0,1.8,-1.4,0);ub(6,3.6,-2.2,1.8,1.4,PI/2);
 kotak(.62,.9,.05,'#8a6a4a',km,1.5,1.7,-1.37,{r:.02});kotak(.54,.82,.06,M('#bcd6de',{roughness:.08,metalness:.5}),km,1.5,1.7,-1.365,{r:.02});
 const por=M('#fbfaf5',{roughness:.18});const wc=grup(km,0,0,-.9);sil(.2,.26,.36,por,wc,0,.18,.28);const mk=sil(.3,.2,.2,por,wc,0,.44,.3,{n:36});mk.scale.set(1,1,1.25);const bib=mesh(new THREE.TorusGeometry(.27,.045,12,44),por,wc,0,.55,.3);bib.rotation.x=PI/2;bib.scale.y=1.25;const wrn=M('#a9d8e6',{roughness:.08});const mang=mesh(new THREE.CircleGeometry(.24,40),wrn,wc,0,.548,.3);mang.rotation.x=-PI/2;mang.scale.y=1.25;const tut=grup(wc,0,.58,.0);tut.rotation.x=-1.42;const tt=mesh(new THREE.CylinderGeometry(.29,.29,.035,40),por,tut,0,0,.3);tt.scale.z=1.2;
 const tg=grup(wc,0,.82,-.18);kotak(.66,.5,.03,por,tg,0,0,-.12,{r:.012});const dpn=kotak(.66,.5,.03,por,tg,0,0,.12,{r:.012});for(const q of[-1,1])kotak(.03,.5,.26,por,tg,q*.315,0,0,{r:.012});kotak(.64,.03,.25,por,tg,0,-.23,0,{r:.01});const ttg=kotak(.7,.05,.3,por,tg,0,.275,0,{r:.02});const aT=M('#a9d8e6',{roughness:.08});const air=kotak(.6,.02,.22,aT,tg,0,.12,0,{r:.004});sil(.022,.022,.03,'#c4cad0',tg,.2,.315,0,{m:{metalness:.8,roughness:.2}});
 const kran=grup(km,-1.35,1.15,-1.36);sil(.03,.03,.22,'#c4cad0',kran,0,0,.11,{r:[PI/2,0,0],m:{metalness:.85,roughness:.2}});sil(.026,.026,.12,'#c4cad0',kran,0,-.06,.2,{m:{metalness:.85,roughness:.2}});kotak(.16,.025,.03,'#c23a2b',kran,0,.06,.1,{r:.01});sil(.27,.22,.42,'#4a86b8',km,-1.35,.21,-1.05,{n:30});kran.scale.setScalar(1.5);kotak(1.05,.05,.24,'#a8743f',km,-1.35,1.62,-1.27,{r:.01});[['#e8ac3a',.3],['#c8505a',.24],['#4a86b8',.34],['#fff8ea',.2]].forEach(([c,t],i)=>{const x=-1.74+i*.25;sil(.07,.08,t,c,km,x,1.645+t/2,-1.26,{n:24});sil(.03,.03,.06,'#33383d',km,x,1.675+t,-1.26)});kotak(.5,.025,.03,'#c4cad0',km,-.72,1.42,-1.34,{r:.01,m:{metalness:.8,roughness:.25}});kotak(.4,.62,.035,'#d9604f',km,-.72,1.12,-1.32,{r:.015});kotak(.4,.06,.04,'#fff8ea',km,-.72,.92,-1.32,{r:.01});d(km);
 // potongan toilet: tangki tembus pandang, air merembes lewat klep
 const pt=grup();const kc=M('#dff0f2',{transparent:true,opacity:.28,roughness:.1,depthWrite:false});kotak(1.5,1.15,.7,kc,pt,0,1.55,0,{r:.05}).castShadow=false;const pa=M('#6fc0dc',{transparent:true,opacity:.5,roughness:.1,depthWrite:false});const airB=kotak(1.4,.8,.6,pa,pt,0,1.42,0,{r:.03});kotak(1.6,.09,.8,por,pt,0,.96,0,{r:.03});sil(.17,.17,.6,kc,pt,0,.66,0).castShadow=false;const klep=grup(pt,0,1.04,0);const kk=sil(.25,.25,.07,M('#c23a2b',{roughness:.7}),klep,0,0,0,{n:34});sil(.07,.1,.1,'#c23a2b',klep,0,.07,0);sil(.01,.01,.75,'#c4cad0',klep,0,.48,0);const mgk=mesh(new THREE.CylinderGeometry(.75,.42,.42,44,1,true),new THREE.MeshStandardMaterial({color:'#fbfaf5',roughness:.2,side:THREE.DoubleSide}),pt,0,.24,.0);const am=mesh(new THREE.CircleGeometry(.62,40),M('#a9d8e6',{roughness:.08}),pt,0,.33,0);am.rotation.x=-PI/2;const tts=Array.from({length:14},(_,i)=>{const q=bola(.035,'#2f8fd0',pt,0,0,0,[1.3,2,1.3],{roughness:.1});q.userData.i=i;return q});d(pt);
 // meteran
 const mt=grup();sil(.95,.95,.28,'#2f5f8a',mt,0,0,0,{r:[PI/2,0,0],n:56,m:{metalness:.3,roughness:.4}});for(const q of[-1,1])sil(.17,.17,.7,'#b98a4a',mt,q*1.2,-.15,-.05,{r:[0,0,PI/2],m:{metalness:.7,roughness:.35}});const mk1=grup(mt,0,0,.15);const muka=n=>(x,H,V)=>{x.fillStyle='#fffdf5';x.beginPath();x.arc(H/2,V/2,H/2,0,7);x.fill();for(let i=0;i<40;i++){const q=i/40*6.283;x.save();x.translate(H/2,V/2);x.rotate(q);x.fillStyle='#20242a';x.fillRect(-3,-H*.47,i%4?5:10,i%4?24:44);x.restore()}[...n].forEach((c,i)=>{rr(x,170+i*92,300,84,124,12,i>4?'#c23a2b':'#20242a');tulis(x,c,212+i*92,396,96,'#fff')});tulis(x,'m³ air',H/2,260,52,'#8b8780',600)};
 const m1=papan(1.72,1.72,900,muka('004821'),mk1,0,0,0),m2=papan(1.72,1.72,900,muka('004823'),mk1,0,0,.001);const jr=grup(mt,0,-.34,.17);kotak(.03,.34,.012,'#e5402f',jr,0,.12,0,{r:.005});sil(.05,.05,.02,'#20242a',jr,0,0,.005,{r:[PI/2,0,0]});d(mt);
 // galon
 const gl=grup();const gm=M('#5fa8d6',{transparent:true,opacity:.75,roughness:.15});const gs=Array.from({length:37},(_,i)=>{const b=Math.floor(i/10),r=i%10;const g=grup(gl,((r%5)-2)*.52,b*.68,Math.floor(r/5)*-.52+.2);sil(.22,.22,.46,gm,g,0,.23,0,{n:20});bola(.22,gm,g,0,.46,0,[1,.5,1]);sil(.06,.06,.1,'#f4f2ea',g,0,.6,0);return g});d(gl);
 // botol pewarna
 const bt=grup();sil(.17,.17,.42,'#7a2fa0',bt,0,.21,0,{n:28,m:{roughness:.25}});sil(.05,.13,.16,'#fff8ea',bt,0,.5,0);sil(.02,.035,.1,'#fff8ea',bt,0,.62,0);const lb=papan(.3,.26,400,(x,H,V)=>{rr(x,0,0,H,V,16,'#fffdf5');tulis(x,'PEWARNA',H/2,V*.42,62,'#7a2fa0');tulis(x,'makanan',H/2,V*.72,66,'#20242a',600)},bt,0,.22,.173);const tetes=Array.from({length:3},(_,i)=>{const q=bola(.022,'#7a2fa0',undefined,0,-9,0,[1,1.4,1],{roughness:.2});return q});const tb=grup();tetes.forEach(q=>tb.add(q));d(tb);d(bt);
 // karet klep baru
 const kb=grup();sil(.42,.42,.1,M('#c23a2b',{roughness:.7}),kb,0,0,0,{n:44});sil(.1,.2,.16,'#c23a2b',kb,0,.12,0);const rnt=mesh(new THREE.TorusGeometry(.4,.03,10,44),M('#8f2a1f'),kb,0,-.05,0);rnt.rotation.x=PI/2;for(let i=0;i<7;i++){const q=mesh(new THREE.TorusGeometry(.035,.01,8,16),M('#c4cad0',{metalness:.8,roughness:.3}),kb,0,.24+i*.055,0);q.rotation.y=i%2*PI/2}d(kb);
 const tag=n=>(x,H,V)=>{app(x,H,V,'tagihan air','#2f5f8a');barisApp(x,H,200,'Bulan lalu','Rp95.000',{z:36});rr(x,32,360,H-64,250,24,n?'#ffd9d2':'#fff');tulis(x,'Bulan ini',H/2,430,44,'#8b8780',600);tulis(x,n?'Rp310.000':'. . .',H/2,540,78,n?'#c23a2b':'#20242a');tulis(x,'Ilustrasi',H/2,1040,30,'#8b8780',600)};
 const kr=t=>(o,x,z,ry,p,m)=>o.di(x,0,z,ry).pose(p).muka(m).kedip(t+x).napas(t);
 const SS={cahaya:'studio'},UNGU=new THREE.Color('#8a3fb5'),BIRU=new THREE.Color('#a9d8e6');
 const warna=(tk,mg)=>{aT.color.copy(BIRU).lerp(UNGU,tk);wrn.color.copy(BIRU).lerp(UNGU,mg)};
 const met=(t,v,n)=>{m1.visible=!n;m2.visible=!!n;jr.rotation.z=-t*v;mt.position.set(0,1.5,0)};
 const rembes=(t,v=1)=>tts.forEach((q,i)=>{const k=(t*v+i/14)%1;q.position.set(Math.sin(i*2.4)*.07,.98-k*.62,Math.cos(i*2.4)*.07)});
 W.bebas(mt,bt);
 window.gambar=W.film([
 {a:0,isi:[rm,A,kop],cam:[1.4,1.6,4.0],ke:[1.0,1.5,3.4],lihat:[0,1.1,0],f:t=>{kr(t)(A,.1,.3,2.9,{bK:[-.3,0,.25],sK:-.1},'datar');kop.position.set(.62,0,.35)}},
 {a:a('h1','pas'),jauh:1.65,isi:[rm,A,kop],cam:[.3,1.5,2.6],ke:[.15,1.45,2.2],lihat:[0,1.2,0],f:t=>{kr(t)(A,0,0,.05,{bK:[-1.1,0,.05],sK:-.9,kpl:[.2,0,0]},'kaget');kop.position.set(-.65,0,-.1)}},
 {a:a('h1','tagihan'),isi:[st,h],...SS,cam:[.35,1.25,3.0],ke:[.05,1.15,2.6],lihat:[0,1.12,0],f:(t,k)=>{const n=t>w('h1','naik')-.12?1:0;h.di(0,1.12,0,-.16+k*.2,-.04).layar('tg'+n,tag(n))}},
 {a:a('h2'),isi:[km],jauh:1.12,cam:[-.6,1.6,1.6],ke:[-.8,1.45,1.2],lihat:[-1.25,1.15,-1.1],f:t=>warna(0,0)},
 {a:a('h2','terus'),jauh:1.7,isi:[km,A],cam:[.3,1.5,2.8],ke:[.1,1.45,2.3],lihat:[0,1.2,.3],f:t=>{warna(0,0);kr(t)(A,.05,.4,0,{bK:[-.5,0,.6],bN:[-.5,0,-.6],sK:-.9,sN:-.9,kpl:[0,0,.1]},'kaget')}},
 {a:a('a1'),isi:[st,mt],...SS,jauh:2.05,cam:[.5,1.3,3.0],ke:[.2,1.2,2.6],lihat:[0,1.12,0],f:t=>met(t,0)},
 {a:a('a1','tapi'),isi:[st,mt],...SS,jauh:1.9,cam:[-.3,1.1,2.4],ke:[-.1,1.0,2.0],lihat:[0,.98,0],f:t=>met(t,2.6)},
 {a:a('a2'),jauh:1.65,isi:[km,A],cam:[-.3,1.5,2.8],ke:[-.1,1.45,2.3],lihat:[0,1.2,.3],f:t=>{warna(0,0);kr(t)(A,0,.4,0,{bK:[-1.9,0,-.25],sK:-.8,kpl:[0,Math.sin(t*3)*.4,0]},'sedih')}},
 {a:a('a2','lantai'),isi:[dp],cahaya:D,jauh:1.2,cam:[.8,1.8,2.8],ke:[.5,1.6,2.4],lihat:[.2,.3,-.4]},
 {a:a('a2','dinding'),isi:[rm],jauh:1.1,cam:[1.4,1.8,1.6],ke:[1.0,1.7,1.2],lihat:[.8,1.5,-2.6]},
 {a:a('a3'),isi:[km],jauh:1.7,cam:[1.3,1.6,2.6],ke:[1.0,1.5,2.2],lihat:[0,.9,-.7],f:t=>warna(0,0)},
 {a:a('a3','toilet')-.1,isi:[km],jauh:1.25,cam:[.4,1.5,1.4],ke:[.3,1.4,1.1],lihat:[0,.72,-.8],f:t=>{warna(0,0);W.goyang=Math.abs(getar(t,w('a3','toilet'),6,40))*.03}},
 {a:a('b1'),foto:1},
 {a:a('b1','airnya'),isi:[st,pt],...SS,jauh:1.5,cam:[.8,1.5,3.6],ke:[.4,1.4,3.1],lihat:[0,1.05,0],f:t=>{rembes(t,.8);klep.rotation.z=.07}},
 {a:a('b1','nggak:2'),isi:[km],jauh:1.3,cam:[-1.0,1.3,1.8],ke:[-.7,1.2,1.5],lihat:[0,.45,-.5],f:t=>warna(0,0)},
 {a:a('b2'),jauh:1.65,isi:[km,A],cam:[.3,1.5,2.8],ke:[.15,1.45,2.3],lihat:[0,1.2,.3],f:t=>{warna(0,0);kr(t)(A,0,.4,.05,{bK:[-1.0,0,-.2],sK:-1.2,bN:[-.4,0,-.5],sN:-.9},'datar')}},
 {a:a('b2','bisa'),isi:[st,pt],...SS,jauh:1.35,cam:[-.6,1.3,2.8],ke:[-.3,1.1,2.3],lihat:[0,.85,0],f:t=>{rembes(t,1.5);klep.rotation.z=.07}},
 {a:a('b3'),isi:[st,gl],...SS,jauh:1.95,cam:[1.5,2.0,4.6],ke:[1.0,1.8,4.0],lihat:[0,1.15,0],utuh:1,f:t=>gs.forEach((g,i)=>{const s=u(t,w('b3')-.05+i*.03,.28);g.visible=s>0;g.position.y=Math.floor(i/10)*.68+(1-jatuh(s))*1.1})},
 {a:a('c0'),foto:1},
 {a:a('c0','satu')-.1,isi:[dp,A],cahaya:D,cam:[.5,1.6,3.2],ke:[.3,1.5,2.7],lihat:[0,1.1,-.6],f:t=>kr(t)(A,0,-.5,.1,{bK:[-1.9,0,-.25],sK:-.8},'senyum')},
 {a:a('c1'),isi:[st,mt],...SS,jauh:2.05,cam:[.4,1.25,3.0],ke:[.1,1.18,2.6],lihat:[0,1.12,0],f:t=>met(t,0)},
 {a:a('c1','jangan'),isi:[km],jauh:1.12,cam:[-.5,1.6,1.5],ke:[-.7,1.5,1.2],lihat:[-1.25,1.155,-1.1],f:t=>warna(0,0)},
 {a:a('c1','angkanya'),isi:[st,mt],...SS,jauh:2.05,cam:[-.4,1.25,2.8],ke:[-.1,1.18,2.3],lihat:[0,1.12,0],f:t=>met(t,2.6,t>w('c1','berubah')-.05)},
 {a:a('c2'),isi:[st,bt],...SS,jauh:1.6,cam:[.5,1.3,1.9],ke:[.2,1.2,1.6],lihat:[0,1.1,0],f:(t,k)=>{bt.scale.setScalar(1.6);bt.position.set(0,.88,0);bt.rotation.set(0,-.3+k*.4,0)}},
 {a:a('c2','tetesin'),isi:[km,bt,tb],jauh:1.3,cam:[.7,2.5,.75],ke:[.5,2.4,.5],lihat:[0,1.05,-1.05],utuh:1,f:t=>{ttg.visible=false;const T=w('c2','tetesin')+.1;const q=cl((t-T-.4)/1.4);warna(q*.9,0);bt.scale.setScalar(.6);bt.position.set(.16,1.5,-1.08);bt.rotation.set(0,0,2.5);tetes.forEach((e,i)=>{const s=(t-T-i*.32)/.35;e.visible=s>0&&s<1;e.position.set(-.08,1.2-s*s*.28,-1.08)})}},
 {a:a('c3'),isi:[km],jauh:1.25,cam:[.35,1.75,.9],ke:[.25,1.6,.65],lihat:[0,.62,-.65],f:t=>{ttg.visible=true;warna(.9,.04)}},
 {a:a('c3','air'),isi:[km],jauh:1.05,cam:[.25,1.7,.5],ke:[.15,1.5,.25],lihat:[0,.55,-.6],f:t=>warna(.9,io(u(t,w('c3','ikut')-.3,1.3))*.8)},
 {a:a('d1'),jauh:1.65,isi:[km,A],cam:[-.3,1.5,2.8],ke:[-.1,1.45,2.3],lihat:[0,1.2,.3],f:t=>{warna(0,0);kr(t)(A,0,.4,-.05,t>w('d1','nggak')-.05?{bK:[-1.4,0,Math.sin(t*10)*.25],sK:-.5}:{bK:[-.5,0,.6],bN:[-.5,0,-.6],sK:-.9,sN:-.9},t>w('d1','nggak')-.05?'senyum':'kaget')}},
 {a:a('d1','seringnya'),isi:[st,kb],...SS,jauh:1.25,cam:[.7,1.75,2.0],ke:[.4,1.6,1.7],lihat:[0,1.15,0],f:t=>{kb.position.set(0,1.02,0);kb.rotation.set(.35,t*.7,0)}},
 {a:a('d2'),isi:[st,mt],...SS,jauh:2.05,cam:[.3,1.2,2.5],ke:[.1,1.1,2.1],lihat:[0,1.05,0],f:t=>met(t,2.6,1)},
 {a:a('d2','berarti'),isi:[rm,T],cam:[.4,1.5,3.1],ke:[.2,1.45,2.6],lihat:[0,1.15,0],f:t=>kr(t)(T,0,0,.1,{bK:[-2.4,0,-.3],sK:-.5+Math.sin(t*9)*.2},'senyum')},
 {a:a('z1'),foto:1}],{geser:-.05});})();
