// Telepon dari "bank" yang minta enam angka.
import {dunia,THREE,L,cl,u,eo,io,back,getar,jatuh,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,papan,app,barisApp}=W; const a=(b,k)=>w(b,k)-.06, D='dalam';
 const rg=d(W.ruang()),st=d(W.studio('#27474f')),gl=d(W.studio('#23262d')),A=d(W.ryan()),X=d(W.orang({baju:'#4a4f58',celana:'#23262d',rambut:'#1a1412',s:1.0})),V1=d(W.orang({baju:'#4f8f7a',s:.98})),O=d(W.orang({baju:'#c8505a',gaya:'hijab',rambut:'#7a2f45',s:.94})),h=d(W.hp(1));rg.meja.visible=false;
 // brankas
 const br=grup();const mb=M('#3c4a55',{metalness:.45,roughness:.4});kotak(1.3,1.3,.9,mb,br,0,.65,-.46,{r:.05});kotak(1.08,1.08,.06,'#14191d',br,0,.65,-.02,{r:.02});const pt=grup(br,-.56,.65,.03);kotak(1.12,1.12,.1,M('#54646f',{metalness:.45,roughness:.35}),pt,.56,0,0,{r:.04});const put=grup(pt,.56,0,.09);sil(.17,.17,.06,M('#c9a13a',{metalness:.7,roughness:.3}),put,0,0,0,{r:[Math.PI/2,0,0]});for(let i=0;i<4;i++){const q=kotak(.5,.045,.045,M('#c9ced2',{metalness:.7,roughness:.3}),put,0,0,.04,{r:.02});q.rotation.z=i*Math.PI/4}const ug=Array.from({length:9},(_,i)=>{const q=W.uang(br);q.scale.setScalar(.75);q.userData.i=i;return q});d(br);
 // headset
 const hs=grup();const hm=M('#15181b',{roughness:.5});mesh(new THREE.TorusGeometry(.2,.016,8,30,Math.PI),hm,hs);bola(.05,hm,hs,.2,0,0,[.7,1.2,1.2]);bola(.05,hm,hs,-.2,0,0,[.7,1.2,1.2]);W.pipa([[.2,-.02,.02],[.17,-.1,.14],[.06,-.115,.2]],.009,hm,hs);X.kp.add(hs);hs.position.set(0,.2,0);
 // kartu
 const kt=grup();const muka=papan(1.6,1.0,1000,(x,H,V)=>{rr(x,0,0,H,V,50,'#2f6d7a');rr(x,80,190,130,100,18,'#e8c35a');tulis(x,'BANK LO',H-70,120,64,'#fff8ea',800,'right');tulis(x,'5412  ••••  ••••  0027',80,400,72,'#fff8ea',700,'left');tulis(x,'NAMA LO',80,540,50,'#cfe3e4',600,'left')},kt,0,0,.012);const blk=papan(1.6,1.0,1000,(x,H,V)=>{rr(x,0,0,H,V,50,'#2a5f6b');x.fillStyle='#14191d';x.fillRect(0,80,H,120);rr(x,70,260,560,90,10,'#f3ead6');rr(x,640,260,150,90,10,'#fff');tulis(x,'•••',715,325,70,'#c23a2b');rr(x,70,410,H-140,150,24,'#ffc531');tulis(x,'Telepon: nomor resmi',H/2,508,62,'#20242a')},kt,0,0,-.012,Math.PI);kotak(1.58,.98,.018,'#2f6d7a',kt,0,0,0,{r:.008});d(kt);
 const bnk=grup();kotak(3,.2,1.2,'#d8d2c2',bnk,0,.1,0,{r:.02});for(let i=0;i<4;i++)sil(.12,.12,1.4,'#f3ead6',bnk,-1.05+i*.7,.9,.3,{n:18});kotak(2.6,1.4,.6,'#c9bfa8',bnk,0,.9,-.2,{r:.02});kotak(3,.26,1.2,'#e8dfc8',bnk,0,1.72,0,{r:.02});const at=new THREE.Shape([new THREE.Vector2(-1.55,0),new THREE.Vector2(1.55,0),new THREE.Vector2(0,.7)]);const atp=mesh(new THREE.ExtrudeGeometry(at,{depth:1.1,bevelEnabled:false}),M('#e8dfc8'),bnk,0,1.85,-.55);papan(1.3,.3,700,(x,H,V)=>{tulis(x,'BANK',H/2,V*.8,150,'#2f6d7a')},bnk,0,1.72,.62);d(bnk);
 const masuk=(nama,ket,c='#16303a')=>(x,H,V)=>{x.fillStyle=c;x.fillRect(0,0,H,V);x.fillStyle='#cfe3e4';x.beginPath();x.arc(H/2,340,125,0,7);x.fill();tulis(x,'BANK',H/2,366,76,'#16303a');tulis(x,nama,H/2,560,70,'#fff8ea');tulis(x,ket,H/2,630,42,'#b9c4cc',600);x.fillStyle='#e5402f';x.beginPath();x.arc(150,860,72,0,7);x.fill();x.fillStyle='#22a861';x.beginPath();x.arc(H-150,860,72,0,7);x.fill();for(const [X1,r]of[[150,2.3],[H-150,0]]){x.save();x.translate(X1,860);x.rotate(r);x.strokeStyle='#fff';x.lineWidth=17;x.lineCap='round';x.beginPath();x.arc(8,-8,30,Math.PI*.55,Math.PI*1.0+.5);x.stroke();x.restore()}};
 const ANG=['4','8','1','9','3','6'];const otp=n=>(x,H,V)=>{app(x,H,V,'pesan','#33424d');rr(x,32,200,H-64,420,28,'#fff');tulis(x,'Kode OTP lo',H/2,290,54,'#20242a',700);for(let i=0;i<6;i++){rr(x,46+i*78,340,68,110,14,i<n?'#ffe0a0':'#ece7da');if(i<n)tulis(x,ANG[i],80+i*78,416,64,'#20242a')}tulis(x,'JANGAN KASIH',H/2,540,50,'#c23a2b');tulis(x,'KE SIAPA PUN',H/2,592,46,'#c23a2b')};
 const notif=(x,H,V)=>{app(x,H,V,'notifikasi','#33424d');rr(x,32,200,H-64,330,28,'#fff');rr(x,32,200,16,330,8,'#e5402f');tulis(x,'Transaksi berhasil',72,280,46,'#20242a',800,'left');tulis(x,'Rp9.900.000',72,388,62,'#c23a2b',800,'left');tulis(x,'Kartu kredit ...0027',72,460,38,'#8b8780',600,'left');tulis(x,'Ilustrasi',H/2,620,34,'#8b8780',600)};
 const tutup=m=>(x,H,V)=>{masuk(m?'Ditutup':'"Bank"',m?'panggilan selesai':'00:42',m?'#3a1f1c':'#16303a')(x,H,V)};
 const blok=n=>(x,H,V)=>{app(x,H,V,'kartu kredit','#33424d');rr(x,60,200,H-120,250,28,n?'#8b9198':'#2f6d7a');tulis(x,'... 0027',H-90,400,54,'#fff8ea',700,'right');rr(x,32,500,H-64,130,26,n?'#22a861':'#e5402f');tulis(x,n?'KARTU DIBLOKIR':'Blokir kartu',H/2,584,n?50:56,'#fff')};
 const iasc=(x,H,V)=>{app(x,H,V,'lapor','#33424d');rr(x,32,200,H-64,330,28,'#ffe6a6');tulis(x,'IASC',H/2,320,110,'#20242a');tulis(x,'Indonesia Anti-Scam',H/2,400,46,'#6a5f45',700);tulis(x,'iasc.ojk.go.id',H/2,472,50,'#c23a2b',800);barisApp(x,H,570,'Bukti transfer','siapin',{z:40,c:'#22a861'});barisApp(x,H,710,'Kronologi','siapin',{z:40,c:'#22a861'})};
 const ibu=(x,H,V)=>{x.fillStyle='#16303a';x.fillRect(0,0,H,V);x.fillStyle='#c8505a';x.beginPath();x.arc(H/2,340,130,0,7);x.fill();tulis(x,'Ibu',H/2,378,100,'#fff8ea');tulis(x,'memanggil...',H/2,570,52,'#b9c4cc',600);x.fillStyle='#22a861';x.beginPath();x.arc(H/2,860,72,0,7);x.fill()};
 const kr=t=>(o,x,z,ry,p,m)=>o.di(x,0,z,ry).pose(p).muka(m).kedip(t+x).napas(t);const TLP={bK:[-2.3,0,-.3],sK:-1.95};
 const gelap=()=>{W.lampu.position.set(.8,1.9,1.1);W.lampu.intensity=7;W.lampu.color.set('#ffb070')};const SS={cahaya:'studio'},HP={isi:[st,h],...SS,cam:[.35,1.25,3.0],ke:[.05,1.15,2.65],lihat:[0,1.12,0]};
 const hp=(k,f,s=1)=>(t,q)=>h.di(0,1.12,0,s*(-.16+q*.2),-.04).layar(k,f);
 const buka=q=>{pt.rotation.y=-q*2.0};
 window.gambar=W.film([
 {a:0,...HP,f:(t,k)=>{h.di(Math.sin(t*50)*.012*(t%1<.5?1:0),1.12,0,-.14+k*.2,-.04).layar('ms',masuk('Bank Lo','panggilan masuk'))}},
 {a:a('h1','kami'),isi:[rg,A],cahaya:D,cam:[.4,1.5,2.5],ke:[.2,1.45,2.0],lihat:[0,1.2,0],f:t=>kr(t)(A,0,-.1,.1,TLP,'datar')},
 {a:a('h1','transaksi'),jauh:1.65,isi:[rg,A],cahaya:D,cam:[-.2,1.55,1.8],ke:[-.05,1.5,1.35],lihat:[0,1.35,0],f:t=>kr(t)(A,0,-.1,0,TLP,'kaget')},
 {a:a('h2'),jauh:1.7,isi:[gl,X],cahaya:'remang',cam:[.5,1.5,2.4],ke:[.25,1.45,1.9],lihat:[0,1.25,0],f:t=>{gelap();kr(t)(X,0,0,.1,{bK:[-.6,0,.2],sK:-.9+Math.sin(t*5)*.1},'senyum')}},
 {a:a('h2','terus'),...HP,f:t=>h.di(0,1.12,0,.05,-.04).layar('o'+Math.min(6,Math.floor((t-w('h2','terus'))/.22)),otp(Math.min(6,Math.floor((t-w('h2','terus'))/.22))))},
 {a:a('h3'),isi:[st,br],...SS,cam:[.9,1.4,3.4],ke:[.5,1.25,2.8],lihat:[0,.85,0],f:t=>{const q=io(u(t,w('h3','bukain')-.1,.7));put.rotation.z=-u(t,w('h3'),1)*4;br.position.y=.15;buka(q);ug.forEach((g,i)=>{const s=t-w('h3','bukain')-.5-i*.09;g.visible=s<0||s<1.2;const k=s>0?s:0;g.position.set(((i%3)-1)*.24+k*(.2+acak(i)*.8),.35+Math.floor(i/3)*.24+k*(.7+acak(i+3)*.7),.03+k*1.5);g.rotation.z=k*(acak(i)-.5)*4})}},
 {a:a('a1'),isi:[rg,V1],cahaya:D,cam:[-.4,1.5,2.6],ke:[-.2,1.45,2.1],lihat:[0,1.2,0],f:t=>kr(t)(V1,0,-.1,-.1,TLP,'datar')},
 {a:a('a1','ngaku'),jauh:1.7,isi:[gl,X],cahaya:'remang',cam:[-.4,1.5,2.2],ke:[-.2,1.45,1.8],lihat:[0,1.25,0],f:t=>{gelap();kr(t)(X,0,0,-.1,{bN:[-.6,0,-.2],sN:-.9+Math.sin(t*5)*.1},'senyum')}},
 {a:a('a2'),isi:[rg,V1],cahaya:D,cam:[.3,1.5,2.2],ke:[.1,1.45,1.8],lihat:[0,1.25,0],f:t=>kr(t)(V1,0,-.1,.1,{...TLP,bN:[-.6,0,-.3],sN:-1.0},'senyum')},
 {a:a('a2','tinggal'),...HP,f:hp('o6',otp(6),-1)},
 {a:a('a3'),...HP,f:(t,k)=>h.di(getar(t,w('a3')+.1,5,60)*.03,1.12,0,-.14+k*.2,-.04).layar('nt',notif)},
 {a:a('a3','kepakai')-.55,isi:[rg,V1],cahaya:D,cam:[.2,1.55,1.9],ke:[.05,1.5,1.45],lihat:[0,1.35,0],f:t=>kr(t)(V1,0,-.1,0,{bK:[-2.35,0,-.35],bN:[-2.35,0,.35],sK:-1.9,sN:-1.9},'kaget')},
 {a:a('b1'),foto:1},
 {a:a('b1','terus'),jauh:1.7,isi:[gl,X],cahaya:'remang',cam:[.2,1.5,2.0],ke:[.1,1.45,1.5],lihat:[0,1.3,0],f:t=>{gelap();W.lampu.color.set('#ff6a4a');kr(t)(X,0,0,0,{bK:[-1.3+Math.sin(t*13)*.15,0,.05],sK:-.5,bdn:[.12,0,0]},'marah')}},
 {a:a('c0'),jauh:1.7,isi:[rg,A],cahaya:D,cam:[.3,1.5,2.4],ke:[.1,1.45,2.0],lihat:[0,1.2,0],f:t=>kr(t)(A,0,-.1,.05,{bK:[-1.9,0,.3],sK:-.9},'senyum')},
 {a:a('c1'),...HP,f:(t,k)=>{const m=t>w('c1','tutup')+.25;h.di(0,1.12,0,-.16+k*.2,-.04).layar('tt'+m,tutup(m))}},
 {a:a('c1','nggak'),jauh:1.8,isi:[gl,X],cahaya:'remang',cam:[-.2,1.5,2.0],ke:[-.1,1.45,1.6],lihat:[0,1.3,0],f:t=>{gelap();kr(t)(X,0,0,0,{bK:[-.4,0,.6],bN:[-.4,0,-.6],sK:-.9,sN:-.9},'kaget')}},
 {a:a('c2'),jauh:2.1,geser:.03,isi:[st,kt],...SS,cam:[.3,1.25,3.0],ke:[.1,1.15,2.6],lihat:[0,1.08,0],f:t=>{kt.position.set(0,1.08,0);kt.rotation.set(-.08,Math.PI*io(u(t,w('c2','nomor')-.3,.8))+.15,0)}},
 {a:a('c3'),...HP,f:hp('o6',otp(6),1)},
 {a:a('c3','pin')-.1,jauh:2.3,geser:.03,isi:[st,kt],...SS,cam:[-.3,1.25,2.5],ke:[-.1,1.15,2.1],lihat:[0,1.08,0],f:t=>{kt.position.set(0,1.08,0);kt.rotation.set(-.08,Math.PI-.12,0)}},
 {a:a('c4'),jauh:1.75,isi:[st,bnk],...SS,cam:[1.2,1.7,5.2],ke:[.7,1.5,4.6],lihat:[0,1.2,0]},
 {a:a('d1'),...HP,f:(t,k)=>{const n=t>w('d1','blokir')+.35?1:0;h.di(0,1.12,0,.16-k*.2,-.04).layar('bl'+n,blok(n))}},
 {a:a('d2'),...HP,f:hp('ia',iasc)},
 {a:a('z1'),...HP,f:hp('ib',ibu,-1)},
 {a:a('z1','bilang'),isi:[rg,O],cahaya:D,cam:[.3,1.5,2.4],ke:[.1,1.45,1.9],lihat:[0,1.2,0],f:t=>kr(t)(O,0,-.1,.05,TLP,'senyum')},
 {a:a('z1','follow'),foto:1}],{geser:-0.07});})();
