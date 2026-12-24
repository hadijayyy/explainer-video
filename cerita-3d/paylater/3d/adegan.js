// Cicilan kecil-kecil yang jadi Rp1,6 juta sebulan.
import {dunia,THREE,L,cl,u,eo,io,back,getar,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,app,barisApp}=W; const a=(b,k)=>w(b,k)-.06;
 const rg=d(W.ruang()),st=d(W.studio('#27474f')),kota=d(W.jalan({kota:true,gunung:false})),A=d(W.ryan()),T=d(W.orang({baju:'#c8505a',gaya:'wanita',rambut:'#3a241a',s:.97})),h=d(W.hp(.92));
 // tumpukan paket: satu belanja = satu kotak
 rg.meja.visible=false; const tumpuk=W.grup();d(tumpuk);const kotakB=[['#c23a2b',.62,.26,.4],['#2f6d7a',.36,.24,.3],['#e8ac3a',.5,.2,.34],['#7a4f8f',.7,.44,.5],['#4c9a4a',.46,.3,.36],['#d98f4a',.4,.26,.34]].map(([c,x,y,z],i)=>{const g=W.grup(tumpuk);W.kotak(x,y,z,c,g,0,y/2,0,{r:.02});W.kotak(x*.16,y+.01,z+.01,'#fff3d6',g,0,y/2,0,{r:.01});g.userData.h=y;return g});
 const susun=(n,t,at,x=0,z=0)=>{let y=0;kotakB.forEach((g,i)=>{g.visible=i<n;const k=i==n-1&&at?eo(u(t,at,.3)):1;g.position.set(x+(acak(i+3)-.5)*.12,y+(1-k)*1.6,z);g.rotation.y=(acak(i)-.5)*.5;y+=g.userData.h})};
 const koper=W.grup();W.kotak(.5,.68,.26,'#2f6d7a',koper,0,.42,0,{r:.06});W.kotak(.3,.05,.05,'#20242a',koper,0,.86,0,{r:.02});for(const q of[-.17,0,.17])W.kotak(.03,.6,.28,'#25565f',koper,q,.42,0,{r:.01});d(koper);
 const beli=(nama,harga,gambar)=>(x,H,V)=>{app(x,H,V,'keranjang');rr(x,32,180,H-64,400,24,'#dfe9e6');gambar(x,H/2,380);tulis(x,nama,40,662,54,'#20242a',800,'left');tulis(x,harga+' / bulan',40,732,52,'#c23a2b',800,'left');rr(x,32,790,H-64,120,26,'#e5402f');tulis(x,'Bayar nanti',H/2,868,54,'#fff')};
 const gSepatu=(x,X,Y)=>{x.fillStyle='#c23a2b';x.beginPath();x.moveTo(X-150,Y-70);x.lineTo(X-50,Y-70);x.quadraticCurveTo(X+10,Y+0,X+150,Y+20);x.lineTo(X+155,Y+60);x.lineTo(X-155,Y+60);x.fill();rr(x,X-162,Y+52,326,32,14,'#fff');x.strokeStyle='#fff';x.lineWidth=9;for(let i=0;i<3;i++){x.beginPath();x.moveTo(X-50+i*34,Y-52+i*24);x.lineTo(X-86+i*34,Y-26+i*24);x.stroke()}};
 const gEar=(x,X,Y)=>{for(const q of[-1,1]){x.fillStyle='#33424d';x.beginPath();x.arc(X+q*62,Y-28,42,0,7);x.fill();rr(x,X+q*62-16,Y-20,32,104,16,'#33424d')}rr(x,X-24,Y+20,48,40,10,'#e8ac3a')};
 const gHp=(x,X,Y)=>{rr(x,X-80,Y-150,160,300,28,'#20242a');rr(x,X-68,Y-134,136,268,18,'#7a4f8f');x.fillStyle='#e8ac3a';x.beginPath();x.arc(X,Y,40,0,7);x.fill()};
 const isi=[['Sepatu','200 rb'],['Earphone','150 rb'],['HP baru','600 rb'],['Liburan','400 rb'],['Belanja lain','250 rb']];
 const daftarC=n=>(x,H,V)=>{app(x,H,V,'cicilan bulan ini','#33424d');isi.slice(0,n).forEach((q,i)=>barisApp(x,H,176+i*138,q[0],q[1],{c:'#c23a2b'}));if(n>5||n==5){rr(x,32,884,H-64,140,24,'#c23a2b');tulis(x,'1,6 jt / bulan',H/2,974,64,'#fff')}};
 const slik=(x,H,V)=>{app(x,H,V,'catatan kredit','#33424d');rr(x,32,180,H-64,170,24,'#fff');tulis(x,'Nama lo',66,286,58,'#20242a',800,'left');[['Bulan 1-4','Lancar','#22a861'],['Bulan 5','Nunggak','#e5402f'],['Bulan 6','Nunggak','#e5402f']].forEach((q,i)=>barisApp(x,H,380+i*142,q[0],q[1],{c:q[2]}));tulis(x,'Ilustrasi',H/2,900,34,'#8b8780',600)};
 const atur=m=>(x,H,V)=>{app(x,H,V,'pengaturan','#33424d');barisApp(x,H,200,'Notifikasi','Nyala',{c:'#22a861'});rr(x,32,346,H-64,170,22,m?'#fbe1dc':'#fff');tulis(x,'Paylater',62,448,54,'#20242a',800,'left');rr(x,H-220,388,150,84,42,m?'#b9b4aa':'#22a861');x.fillStyle='#fff';x.beginPath();x.arc(m?H-178:H-112,430,34,0,7);x.fill();barisApp(x,H,546,'Bahasa','Indonesia')};
 const cat=(x,H,V)=>{x.fillStyle='#fff3c9';x.fillRect(0,0,H,V);tulis(x,'Cicilan gue',44,120,66,'#20242a',800,'left');x.strokeStyle='#e3cf93';x.lineWidth=3;const n=Math.min(5,Math.floor((cat.t-w('s1','tulis'))/.32)+1);for(let i=0;i<8;i++){x.beginPath();x.moveTo(30,230+i*110);x.lineTo(H-30,230+i*110);x.stroke();if(i<n){tulis(x,isi[i][0],50,212+i*110,44,'#20242a',600,'left');tulis(x,isi[i][1],H-44,212+i*110,44,'#c23a2b',800,'right')}}};
 const duduk=(t,o={},m='datar')=>{A.di(0,-.36,-1.35,0).duduk({bK:[-.75,0,-.3],sK:-1.35,bN:[-.75,0,.3],sN:-1.35,kpl:[.3,0,0],...o}).muka(m).kedip(t).napas(t)};
 const lay=(k,f,ry=0)=>(t,kk,dt)=>{h.di(0,1.12-(1-eo(u(dt,0,.3)))*.9,0,ry*(1-kk*1.6),-.05).layar(k,f)};
 const HP={isi:[st,h],cahaya:'studio',cam:[.4,1.25,3.1],ke:[.05,1.15,2.7],lihat:[0,1.12,0]};
 window.gambar=W.film([
 {a:0,isi:[rg,A],cahaya:'dalam',cam:[.9,1.35,2.6],ke:[.5,1.3,1.9],lihat:[0,.95,-1.3],f:t=>duduk(t,{},t>w('h1','lo')+.5?'senyum':'datar')},
 {a:a('h1','sepatu')-.25,...HP,f:lay('sp',beli('Sepatu lari','200 ribu',gSepatu),-.25)},
 {a:a('h2'),isi:[rg,A,tumpuk],cahaya:'dalam',cam:[-.8,1.3,2.9],ke:[-.4,1.2,2.3],lihat:[.1,.8,-.9],f:t=>{duduk(t,{kpl:[.05,0,0],bK:[-2.7,0,.2],sK:-.3},'senyum');susun(1,t,w('h2','dua'),.85,-.2)}},
 {a:a('a1'),...HP,f:lay('er',beli('Earphone','150 ribu',gEar),.25)},
 {a:a('a1','cuma'),isi:[rg,A,tumpuk],cahaya:'dalam',cam:[.9,1.3,2.9],ke:[.6,1.2,2.4],lihat:[.2,.8,-.9],f:t=>{duduk(t,{},'senyum');susun(2,t,w('a1','seratus'),.85,-.2)}},
 {a:a('b1'),isi:[st,h],cahaya:'studio',cam:[-.4,1.25,3.0],ke:[-.1,1.15,2.6],lihat:[0,1.12,0],f:(t,k,dt)=>{h.di(Math.sin(t*40)*.008,1.12,0,.15,-.04).layar('lm',(x,H,V)=>{app(x,H,V,'memuat...','#4a4f55');x.strokeStyle='#8b9198';x.lineWidth=22;x.beginPath();x.arc(H/2,520,90,0,4.4);x.stroke();tulis(x,'HP penuh',H/2,720,54,'#c23a2b')})}},
 {a:a('b1','ganti'),...HP,f:lay('hb',beli('HP baru','600 ribu',gHp),-.22)},
 {a:a('b1','enam'),isi:[rg,A,tumpuk],cahaya:'dalam',cam:[-.7,1.35,3.0],ke:[-.4,1.2,2.5],lihat:[.2,.85,-.9],f:t=>{duduk(t,{},'senyum');susun(3,t,w('b1','enam'),.85,-.2)}},
 {a:a('c1'),isi:[kota,A,T],cam:[.3,1.5,3.7],ke:[.1,1.45,3.2],lihat:[0,1.15,0],f:t=>{A.di(-.42,0,0,.35).pose({kpl:[0,.2,0]}).muka('senyum').kedip(t);T.di(.42,0,0,-.35).pose({bN:[-1.3,0,-.4+Math.sin(t*8)*.15],sN:-.9,kpl:[0,-.2,Math.sin(t*5)*.06]}).muka('senyum').kedip(t+1);kota.maju(3)}},
 {a:a('c1','tiket'),jauh:1.75,isi:[rg,A,koper],cahaya:'dalam',cam:[.8,1.4,3.0],ke:[.5,1.3,2.5],lihat:[.05,.85,0],f:(t,k,dt)=>{A.di(-.35,0,0,.15).pose({bN:[0,0,-2.7],bK:[-.2,0,.3]}).muka('senyum').kedip(t);koper.position.set(.5,Math.abs(getar(dt,0,4,14))*.2,.25);koper.rotation.y=-.3}},
 {a:a('d1'),jauh:1.75,isi:[rg,A,tumpuk],cahaya:'dalam',cam:[0,1.5,3.6],ke:[0,1.35,2.9],lihat:[.05,.95,0],f:(t,k,dt)=>{A.di(-.45,0,.1,.25).pose({bK:[-.8,0,.1],bN:[-.8,0,-.1],sK:-.9,sN:-.9,kpl:[-.1,.2,0]}).muka(t>w('d1','dua')?'kaget':'datar').kedip(t);const n=4+(t>w('d1','kado'))+(t>w('d1','meja'));susun(n,t,n==4?w('d1','baju'):n==5?w('d1','kado'):w('d1','meja'),.45,.1)}},
 {a:a('e1'),isi:[st,h],cahaya:'studio',cam:[.3,1.2,3.0],ke:[0,1.12,2.7],lihat:[0,1.1,0],f:(t,k,dt)=>{const n=Math.max(1,Math.min(4,Math.floor(dt/.45)+1));h.di(0,1.12,0,-.1+k*.15,-.03).layar('d'+n,daftarC(n))}},
 {a:a('e2'),isi:[st,h],cahaya:'studio',cam:[0,1.05,2.6],ke:[0,1.0,2.35],lihat:[0,1.0,0],f:(t,k,dt)=>{h.di(0,1.12,0,.05-k*.1,-.03).layar('d5',daftarC(5));W.goyang=Math.abs(getar(dt,0,6,40))*.03}},
 {a:a('f1'),isi:[rg,A],cahaya:'remang',cam:[.3,1.3,1.9],ke:[.1,1.25,1.3],lihat:[0,.98,-1.25],f:t=>{duduk(t,{kpl:[.12,0,0]},'sedih');W.lampu.position.set(1.4,1.5,-.4);W.lampu.intensity=5}},
 {a:a('f2'),isi:[rg,A,tumpuk],cahaya:'remang',cam:[-1.0,1.4,3.2],ke:[-.6,1.3,2.7],lihat:[.2,.8,-.9],f:t=>{duduk(t,{bK:[-2.35,0,-.35],bN:[-2.35,0,.35],sK:-1.9,sN:-1.9,kpl:[.35,0,0]},'sedih');susun(6,t,0,.95,-.2);W.lampu.position.set(1.4,1.5,-.4);W.lampu.intensity=5}},
 {a:a('g1'),isi:[st,h],cahaya:'studio',cam:[-.4,1.25,3.0],ke:[-.1,1.12,2.65],lihat:[0,1.1,0],f:lay('sl',slik,.2)},
 {a:a('g2'),foto:1},
 {a:a('s1'),isi:[st,h],cahaya:'studio',cam:[.4,1.25,3.0],ke:[.1,1.15,2.7],lihat:[0,1.12,0],f:(t,k)=>{cat.t=t;h.di(0,1.12,0,-.18+k*.2,-.04).layar('ct'+Math.floor((t-w('s1','tulis'))/.32),cat)}},
 {a:a('s2'),isi:[st,h],cahaya:'studio',cam:[-.4,1.25,3.0],ke:[-.1,1.15,2.65],lihat:[0,1.12,0],f:(t,k)=>{const m=t>w('s2','matiin')+.45;h.di(0,1.12,0,.18-k*.2,-.04).layar('at'+m,atur(m))}},
 {a:a('s3'),jauh:1.75,isi:[rg,A,tumpuk],cahaya:'dalam',cam:[.3,1.4,3.4],ke:[.1,1.3,2.9],lihat:[.05,.9,0],f:t=>{A.di(-.45,0,.1,.25).pose({bK:[-1.1,0,.1],sK:-.6}).muka('senyum').kedip(t);const n=t>w('s3','kecil')?(t>w('s3','berkurang')?2:3):4;susun(n,t,0,.45,.1)}},
 {a:a('z1'),foto:1}],{geser:-0.07});})();
