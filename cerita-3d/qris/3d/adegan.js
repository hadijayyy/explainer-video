// QRIS kotak amal yang ditempel orang. Kasus nyata Jakarta, April 2023; tokoh dan tempat di sini rekaan.
import {dunia,THREE,L,cl,u,eo,io,back,getar,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,papan,app}=W; const a=(b,k)=>w(b,k)-.06, D='dalam';
 const st=d(W.studio('#27474f')),A=d(W.ryan()),I=d(W.orang({baju:'#c8505a',gaya:'hijab',rambut:'#7a2f45',s:.94})),X=d(W.orang({baju:'#2a2d33',celana:'#1d2126',rambut:'#15110f',s:1.02})),J=d(W.orang({baju:'#f1eee4',celana:'#3c5a4c',rambut:'#1d1512',s:1})),TK=d(W.orang({baju:'#4f8f7a',s:.98})),h=d(W.hp(.95)),h2=d(W.hp(.2)),u1=grup();rakU();function rakU(){for(let i=0;i<5;i++){const q=W.uang(u1);q.scale.setScalar(.8);q.userData.i=i}d(u1)}
 // pola kotak acak: mirip QR, tidak bisa di-scan
 const kode=(x,X0,Y0,z,benih)=>{const n=21,s=z/n;x.fillStyle='#fff';x.fillRect(X0-s,Y0-s,z+2*s,z+2*s);x.fillStyle='#15181c';for(let i=0;i<n;i++)for(let j=0;j<n;j++){const pojok=(i<8&&j<8)||(i>12&&j<8)||(i<8&&j>12);if(!pojok&&acak(i*31+j*7+benih)>.52)x.fillRect(X0+i*s,Y0+j*s,s+.5,s+.5)}for(const [i,j]of[[0,0],[14,0],[0,14]]){x.fillRect(X0+i*s,Y0+j*s,7*s,7*s);x.fillStyle='#fff';x.fillRect(X0+(i+1)*s,Y0+(j+1)*s,5*s,5*s);x.fillStyle='#15181c';x.fillRect(X0+(i+2)*s,Y0+(j+2)*s,3*s,3*s)}};
 const gbr=(nama,c,benih)=>(x,H,V)=>{rr(x,0,0,H,V,26,'#fffdf5');x.fillStyle=c;x.fillRect(0,0,H,V*.17);tulis(x,'SCAN DI SINI',H/2,V*.12,H*.1,'#fff');kode(x,H*.17,V*.235,H*.66,benih);tulis(x,nama,H/2,V*.93,H*.09,'#20242a')};
 // kotak amal
 const amal=(p)=>{const g=grup(p);kotak(.86,.78,.56,'#2f7d5b',g,0,.75,0,{r:.04});kotak(.92,.07,.62,'#d9b45a',g,0,1.17,0,{r:.02,m:{metalness:.4,roughness:.4}});kotak(.34,.015,.05,'#14181b',g,0,1.21,0,{r:.004});for(const q of[-1,1])for(const r of[-1,1])kotak(.07,.38,.07,'#7a5230',g,q*.36,.19,r*.22,{r:.01});return g};
 // masjid
 const mj=grup();W.lantai(mj,'#3f8a66',12,12,'#327354');kotak(12,5.4,.12,'#f1ead9',mj,0,2.7,-3,{r:.01,m:{roughness:.95}});for(const x of[-2.7,0,2.7]){kotak(1.35,2.3,.05,'#2f7d5b',mj,x,1.55,-2.93,{r:.02});sil(.675,.675,.05,'#2f7d5b',mj,x,2.7,-2.93,{r:[Math.PI/2,0,0],n:40});kotak(1.12,2.2,.06,'#cfe3da',mj,x,1.5,-2.92,{r:.02});sil(.56,.56,.06,'#cfe3da',mj,x,2.6,-2.92,{r:[Math.PI/2,0,0],n:40})}kotak(12,.16,.08,'#d9b45a',mj,0,3.75,-2.9,{r:.01});for(const x of[-1.35,1.35])kotak(.34,5,.34,'#e6dcc4',mj,x,2.5,-2.7,{r:.05});const ka=amal(mj);ka.position.set(0,0,-.2);
 const asli=papan(.5,.62,520,gbr('MASJID','#2f7d5b',3),mj,0,.77,.092),palsu=papan(.52,.64,520,gbr('MASJID','#2f7d5b',40),mj,0,.77,.1);d(mj);
 // stiker besar buat close up
 const cu=grup();kotak(2.2,2.5,.08,'#2f7d5b',cu,0,0,-.06,{r:.05});papan(1.15,1.42,900,gbr('MASJID','#2f7d5b',3),cu,0,0,0);const lp=grup(cu,0,.71,.02);lp.rotation.z=.04;const lps=papan(1.17,1.44,900,gbr('MASJID','#2f7d5b',40),lp,0,-.71,0);lps.material.side=THREE.DoubleSide;d(cu);
 // warung
 const wr=grup();kotak(6,3.4,.1,'#e6d3a6',wr,0,1.7,-1.6,{r:.01});W.lantai(wr,'#b9b1a0',8,7,'#a39b8a');for(let r=0;r<3;r++){kotak(2.9,.05,.36,'#a8743f',wr,0,1.15+r*.5,-1.38,{r:.01});for(let i=0;i<10;i++)kotak(.2,.22+acak(i+r*9)*.14,.2,['#c8505a','#e8ac3a','#4f8f7a','#7a4f8f','#d98f4a'][(i+r)%5],wr,-1.25+i*.28,1.34+r*.5,-1.38,{r:.02})}kotak(2.3,.92,.55,'#2f6d7a',wr,0,.46,-.35,{r:.03});kotak(2.4,.06,.65,'#fff6ea',wr,0,.94,-.35,{r:.02});const dr=grup(wr,.55,.97,-.2);kotak(.3,.38,.03,'#7a5230',dr,0,.19,0,{r:.02});papan(.27,.34,420,gbr('WARUNG','#c23a2b',9),dr,0,.19,.02);papan(1.9,.42,900,(x,H,V)=>{rr(x,0,0,H,V,30,'#c23a2b');tulis(x,'WARUNG',H/2,V*.76,170,'#fff8ea')},wr,0,2.98,-1.5);d(wr);
 // 38 titik
 const kt=grup();kotak(3.6,.08,4.6,'#d9cfb8',kt,0,-.04,0,{r:.03});for(let i=0;i<7;i++){kotak(3.6,.01,.05,'#fff8ea',kt,0,.01,-2+i*.66,{r:.002});if(i<6)kotak(.05,.01,4.6,'#fff8ea',kt,-1.5+i*.6,.01,0,{r:.002})}const pin=Array.from({length:38},(_,i)=>{const g=grup(kt,(acak(i*3+1)-.5)*3.2,0,(acak(i*5+2)-.5)*4.1);bola(.085,'#e5402f',g,0,.3,0,[1,1,1],{roughness:.3});sil(.05,.004,.25,'#e5402f',g,0,.14,0);return g});d(kt);
 const kr=t=>(o,x,z,ry,p,m)=>o.di(x,0,z,ry).pose(p).muka(m).kedip(t+x).napas(t);
 const SS={cahaya:'studio'},HP=(id,f,q=1)=>({isi:[st,h],...SS,cam:[.35*q,1.25,3.0],ke:[.05*q,1.15,2.6],lihat:[0,1.12,0],f:(t,k)=>{const [n,g]=f(t);h.di(0,1.12,0,q*(-.16+k*.2),-.04).layar(id+n,g)}});
 const bayar=n=>(x,H,V)=>{app(x,H,V,'transfer berhasil','#22a861');x.fillStyle='#22a861';x.beginPath();x.arc(H/2,232,66,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=17;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(H/2-30,234);x.lineTo(H/2-6,258);x.lineTo(H/2+33,208);x.stroke();tulis(x,'Rp50.000',H/2,384,80,'#20242a');rr(x,32,414,H-64,210,24,n?'#ffe6a6':'#fff');tulis(x,'Diterima oleh',H/2,474,38,'#8b8780',600);tulis(x,n?'RESTORASI':'. . .',H/2,542,n?60:70,'#20242a');if(n)tulis(x,'MASJID',H/2,602,60,'#20242a');tulis(x,'Ilustrasi',H/2,1040,30,'#8b8780',600)};
 const notif=n=>(x,H,V)=>{x.fillStyle='#16303a';x.fillRect(0,0,H,V);tulis(x,'12:05',H/2,250,120,'#fff8ea',600);if(n){rr(x,24,340,H-48,230,34,'#fff');rr(x,50,372,70,70,18,'#22a861');tulis(x,'Rp',85,424,40,'#fff');tulis(x,'Uang masuk',140,424,48,'#20242a',800,'left');tulis(x,'+ Rp50.000',50,524,72,'#22a861',800,'left')}else{tulis(x,'Belum ada',H/2,470,58,'#b9c4cc',600);tulis(x,'notifikasi',H/2,535,58,'#b9c4cc',600)}};
 const pegangHP=(o,x,z,ry,t,m,dx=.17)=>{kr(t)(o,x,z,ry,{bK:[-1.25,0,.1],sK:-.75,bN:[-.2,0,-.12],kpl:[.25,0,0]},m);h2.di(x+Math.sin(ry)*.46+Math.cos(ry)*dx,1.3,z+Math.cos(ry)*.46-Math.sin(ry)*dx,ry+Math.PI,.35)};
 W.bebas(cu,mj,kt,h2,wr);
 window.gambar=W.film([
 {a:0,isi:[mj,I,A,h2],cahaya:D,jauh:1.7,cam:[1.5,1.6,4.0],ke:[1.0,1.5,3.3],lihat:[0,1.0,0],f:t=>{palsu.visible=true;kr(t)(I,-.95,.1,.9,{bK:[-1.1,0,0],sK:-.3},'senyum');kr(t)(A,.95,.25,-.95,{bK:[-1.1,0,0],sK:-.4},'senyum');h2.di(.5,1.18,.45,-.95,0)}},
 {a:a('h1','uangnya'),isi:[mj,u1],cahaya:D,jauh:1.5,cam:[.5,1.5,2.7],ke:[.3,1.4,2.3],lihat:[0,1.05,-.2],f:(t,k,dt)=>u1.children.forEach((q,i)=>{const s=(dt*.75+.9-i*.3)%1.7;q.visible=s>0;q.position.set(s*.62,1.3+Math.sin(cl(s/1.7)*3.1)*.4+i*.06,.2+s*.2);q.rotation.set(.2,0,-.25+i*.12+s*.3)})},
 {a:a('h2'),...HP('by',t=>[0,bayar(0)])},
 {a:a('h2','terus'),jauh:1.7,isi:[mj,A],cahaya:D,cam:[.3,1.5,2.4],ke:[.1,1.45,1.9],lihat:[0,1.25,.4],f:t=>kr(t)(A,0,.5,.05,{bK:[-.5,0,.6],bN:[-.5,0,-.6],sK:-.9,sN:-.9,kpl:[0,0,.1]},'kaget')},
 {a:a('a1'),isi:[st,X,u1],...SS,jauh:1.6,cam:[-.3,1.5,2.6],ke:[-.1,1.45,2.1],lihat:[0,1.2,0],f:t=>{kr(t)(X,0,0,.05,{bK:[-1.1,0,.1],bN:[-1.1,0,-.1],sK:-.7,sN:-.7},'senyum');u1.children.forEach((q,i)=>{q.visible=true;q.position.set((i-2)*.1,1.12+i*.012,.52+i*.012);q.rotation.set(-.2,0,(i-2)*-.16)})}},
 {a:a('a1','stiker'),isi:[st,cu],...SS,jauh:1.45,cam:[.5,1.35,2.9],ke:[.2,1.25,2.6],lihat:[0,1.15,0],f:t=>{cu.position.set(0,1.15,0);const q=io(u(t,w('a1','ketutup')-.15,.5));lp.rotation.x=-(1-q)*1.9;lp.position.z=.03+(1-q)*.05}},
 {a:a('a2'),isi:[mj,X],cahaya:'remang',jauh:1.2,cam:[-2.6,3.5,3.6],lihat:[.1,.95,0],utuh:1,f:t=>{palsu.visible=false;W.lampu.position.set(0,3,1.5);W.lampu.intensity=9;const x=L(1.9,.55,eo(u(t,w('a2')-.05,1.2)));X.di(x,0,.55,-2.6).pose({bK:[-.6,0,0],sK:-.8}).muka('datar').kedip(t)}},
 {a:a('a2','dia'),isi:[mj,X],cahaya:'remang',jauh:1.55,cam:[.8,1.6,2.6],ke:[.6,1.55,2.3],lihat:[0,1.25,.6],utuh:1,f:t=>{palsu.visible=false;W.lampu.position.set(.8,2.2,2);W.lampu.intensity=9;const y=t<w('a2','kanan')-.05?0:t<w('a2','kiri')-.05?-.8:.8;kr(t)(X,0,.6,.1,{bK:[-.9,0,0],sK:-.9,kpl:[0,y,0]},'datar')}},
 {a:a('a2','terus'),isi:[mj,X],cahaya:'remang',jauh:1.3,cam:[1.5,1.3,1.9],ke:[1.3,1.2,1.7],lihat:[.05,.85,.05],f:t=>{const q=t>w('a2','nempel');palsu.visible=q;W.lampu.position.set(.8,2.0,2);W.lampu.intensity=9;kr(t)(X,-.62,.5,2.35,{bK:[-.95,0,.15],sK:-.15,bdn:[.25,0,0],kpl:[.2,0,0]},'datar')}},
 {a:a('a3'),jauh:1.55,isi:[st,kt],...SS,cam:[1.0,4.6,4.2],ke:[.4,4.3,3.7],lihat:[0,.1,.1],utuh:1,f:t=>{const T=w('a3','polisi');kt.scale.setScalar(.72);kt.position.set(0,.1,.4);pin.forEach((g,i)=>{const s=back(u(t,T-.3+i*.045,.22));g.visible=s>0;g.scale.setScalar(Math.max(.001,s)*1.25)})}},
 {a:a('b1'),foto:1},
 {a:a('b1','nama'),isi:[mj,I,h2],cahaya:D,jauh:1.6,cam:[.5,1.5,2.4],ke:[.3,1.45,2.0],lihat:[0,1.2,.4],f:t=>pegangHP(I,0,.45,.15,t,'senyum')},
 {a:a('b2'),...HP('by',t=>t>w('b2','restorasi')-.08?[1,bayar(1)]:[0,bayar(0)],-1)},
 {a:a('b3'),isi:[st,cu],...SS,jauh:1.4,cam:[-.5,1.35,2.9],ke:[-.2,1.25,2.5],lihat:[0,1.15,0],f:t=>{cu.position.set(0,1.15,0);lp.rotation.x=0;lp.position.z=.02}},
 {a:a('b3','terus'),jauh:1.7,isi:[mj,A],cahaya:D,cam:[-.3,1.5,2.4],ke:[-.1,1.45,1.9],lihat:[0,1.25,.4],f:t=>kr(t)(A,0,.5,-.05,{bK:[-1.9,0,-.25],sK:-.8,kpl:[.05,0,-.1]},'sedih')},
 {a:a('c0'),foto:1},
 {a:a('c1'),isi:[st,cu],...SS,jauh:1.7,cam:[.7,1.3,2.6],ke:[.4,1.25,2.3],lihat:[0,1.15,0],f:t=>{cu.position.set(0,1.15,0);const q=io(u(t,w('c1','ada')-.1,.6));lp.rotation.x=-q*.75;lp.position.z=.02}},
 {a:a('c1','jangan'),isi:[mj,A],cahaya:D,jauh:1.6,cam:[.3,1.5,2.5],ke:[.1,1.45,2.1],lihat:[0,1.2,.4],f:t=>kr(t)(A,0,.5,.05,{bK:[-1.5,0,0],sK:-.1},'datar')},
 {a:a('c2'),...HP('by',t=>[1,bayar(1)])},
 {a:a('c2','terus'),isi:[mj,A,J],cahaya:D,cam:[0,1.55,3.3],ke:[0,1.5,2.8],lihat:[0,1.15,.4],f:t=>{kr(t)(A,.48,.5,-.7,{bK:[-1.1,0,0],sK:-.5},'datar');kr(t)(J,-.48,.5,.7,{kpl:[0,Math.sin(t*7)*(t>w('c2','kalian')?.3:0),0]},t>w('c2','kalian')?'kaget':'datar')}},
 {a:a('c3'),isi:[wr,TK,A,h2],cahaya:D,cam:[.4,1.7,3.8],ke:[.2,1.6,3.2],lihat:[0,1.25,-.4],f:t=>{kr(t)(TK,-.4,-.9,.25,{bK:[-1.3,0,.1],sK:-.7,kpl:[.2,0,0]},'datar');h2.di(-.2,1.3,-.5,.2,-.2);kr(t)(A,.65,.35,-2.6,{bK:[-1.1,0,0],sK:-.5},'datar')}},
 {a:a('c3','begitu'),...HP('nt',t=>t>w('c3','notifikasi')-.1?[1,notif(1)]:[0,notif(0)],-1)},
 {a:a('d1'),...HP('nt',t=>[0,notif(0)])},
 {a:a('d1','jangan'),isi:[wr,TK,A],cahaya:D,cam:[-.3,1.6,3.5],ke:[-.1,1.55,3.0],lihat:[0,1.25,-.3],f:t=>{kr(t)(TK,-.4,-.9,.5,{bK:[-1.0,0,-.1],sK:-.9,kpl:[.2,0,0]},'datar');kr(t)(A,.55,.1,-1.1,{bK:[-1.0,0,.1],sK:-.9,kpl:[.2,0,0]},'datar')}},
 {a:a('e1'),isi:[wr,TK],cahaya:D,jauh:1.5,cam:[.3,1.6,2.9],ke:[.1,1.55,2.5],lihat:[0,1.3,-.5],f:t=>kr(t)(TK,0,-.9,.05,{bK:[-1.0,0,-.3],sK:-1.2},'senyum')},
 {a:a('e1','scan'),isi:[wr,TK,h2],cahaya:'sore',jauh:1.3,cam:[1.2,1.6,1.9],ke:[1.0,1.5,1.6],lihat:[.4,1.15,-.25],f:t=>{kr(t)(TK,-.1,.35,2.3,{bK:[-1.2,0,.2],sK:-.35},'datar');h2.di(.3,1.3,-.02,Math.PI-.8,-.1)}},
 {a:a('z1'),foto:1}],{geser:-.05});})();
