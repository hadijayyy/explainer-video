// Motor bekas Rp8 juta yang jadi Rp12 juta.
import {dunia,THREE,L,cl,u,eo,io,back,getar,jatuh,rr,tulis} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,pijar}=W; const a=(b,k)=>w(b,k)-.06;
 const kota=d(W.jalan({kota:true,gunung:false})),bk=d(W.bengkel()),rm=d(W.rumah()),st=d(W.studio('#27474f'));
 const A=W.ryan();d(A); const jual=W.orang({baju:'#7a4f8f',gaya:'pria',rambut:'#2a2320',s:1.03});d(jual); const mek=W.orang({baju:'#2f6d7a',celana:'#33424d',gaya:'pria',s:1.02});d(mek);
 const m=W.motor({warna:'#c23a2b'});d(m); const N=W.ryan({helm:'#f4efe2'});W.naik(N,m); const h=W.hp(.92);d(h); const as=W.awan(9,undefined,'#d9d9d9',.13);const Asap=W.grup();as.forEach(q=>Asap.add(q));d(Asap);
 const hujan=d(W.hujan()),jt=t=>hujan.jalan(t);
 const motorGambar=(x,cx,cy,s)=>{x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#20242a';for(const q of[-78,82]){x.beginPath();x.arc(q,52,32,0,7);x.fill()}x.fillStyle='#c23a2b';x.beginPath();x.roundRect(-120,-24,120,52,24);x.fill();x.beginPath();x.moveTo(52,-70);x.lineTo(82,-62);x.lineTo(68,44);x.lineTo(-10,48);x.lineTo(-10,26);x.lineTo(34,22);x.fill();x.fillStyle='#20242a';x.beginPath();x.roundRect(-112,-42,112,22,10);x.fill();x.fillRect(38,-86,44,12);x.fillStyle='#c4cad0';for(const q of[-78,82]){x.beginPath();x.arc(q,52,13,0,7);x.fill()}x.restore()};
 const jualan=(x,H,V)=>{x.fillStyle='#f3f1ec';x.fillRect(0,0,H,V);x.fillStyle='#2f6d7a';x.fillRect(0,0,H,150);tulis(x,'jual motor',40,104,56,'#fff8ea',800,'left');rr(x,30,180,H-60,430,24,'#cfe3e4');x.fillStyle='#9aa7a0';x.fillRect(30,520,H-60,90);motorGambar(x,H/2,440,1.7);tulis(x,'Rp8.000.000',40,710,74,'#c23a2b',800,'left');tulis(x,'Matic bekas, siap pakai',40,775,38,'#33383d',600,'left');rr(x,30,830,H-60,96,24,'#22a861');tulis(x,'Hubungi penjual',H/2,894,44,'#fff');for(let i=0;i<3;i++)rr(x,40,975+i*44,(H-80)*(1-i*.2),20,10,'#d5d1c8')};
 const pajak=l=>(x,H,V)=>{x.fillStyle='#f3f1ec';x.fillRect(0,0,H,V);x.fillStyle='#33424d';x.fillRect(0,0,H,150);tulis(x,'cek pajak',40,104,56,'#fff8ea',800,'left');motorGambar(x,H/2,300,1.1);tulis(x,'B 1 RYN',H/2,450,64,'#20242a');[['2025',0],['2026',0]].forEach(([y],i)=>{rr(x,36,510+i*150,H-72,124,22,'#fff');tulis(x,y,76,592+i*150,56,'#20242a',800,'left');rr(x,H-300,534+i*150,232,76,20,l?'#22a861':'#e5402f');tulis(x,l?'LUNAS':'MATI',H-184,590+i*150,48,'#fff')});tulis(x,'Ilustrasi',H/2,900,34,'#8b8780',600)};
 const servis=(bagian,ganti,cam,ke,lihat)=>({jauh:1.9,isi:[bk,m],cahaya:'dalam',cam,ke,lihat,f:(t,k,dt)=>{m.di(0,.0,0,0).tembus(.13);N.g.visible=false;const q=ganti?t>=ganti:0;for(const b of bagian)pijar(b,q?.75+getar(t,ganti,5,20)*.5:.65+Math.sin(t*11)*.35,q?'#19c465':'#ff2a14')}});
 const naiki=(g=[])=>{N.g.visible=true};
 const film=W.film([
 {a:0,isi:[kota,A],cam:[1.3,1.5,3.7],ke:[.7,1.5,2.9],lihat:[0,1.15,0],f:t=>{A.di(0,0,0,.15).pose({bK:[-1.05,0,-.25],sK:-1.15,kpl:[.28,-.12,0]}).muka('sedih').kedip(t).napas(t);kota.maju(3)}},
 {a:a('h1','lo'),isi:[kota,A],cam:[0,1.6,1.75],ke:[0,1.6,1.5],lihat:[0,1.5,0],f:t=>{A.di(0,0,0,0).pose({kpl:[-.08,Math.sin(t*2)*.1,0]}).muka(t>w('h1','beli')-.1?'senyum':'datar').kedip(t);kota.maju(3)}},
 {a:a('h2'),isi:[st,h],cahaya:'studio',cam:[.5,1.3,3.3],ke:[.1,1.2,2.75],lihat:[0,1.15,0],f:(t,k,dt)=>{h.di(0,1.12-(1-eo(u(dt,0,.35)))*.9,0,-.16+k*.2,-.05).layar('jual',jualan)}},
 {a:a('h3'),isi:[rm,jual,m],cam:[1.7,1.45,4.6],ke:[1.1,1.4,4.0],lihat:[.1,.95,0],f:t=>{N.g.visible=false;m.di(.65,0,.1,-.55);const q=Math.sin(t*9)*.12;jual.di(-.6,0,.2,.3).pose({bK:[-1.0+q,0,.35],sK:-.55,bN:[-.35,0,-.2],sN:-1.1,kpl:[0,.1,0]}).muka('senyum').kedip(t)}},
 {a:a('a1'),isi:[kota,m,Asap],cam:[2.5,1.35,3.1],ke:[2.2,1.3,2.8],lihat:[0,.95,-.1],f:(t,k,dt)=>{naiki();const v=2.2*dt+Math.sin(dt*7)*.14;kota.maju(v+4);m.di(0,Math.abs(Math.sin(t*26))*.008,Math.sin(dt*7)*.06,0).putar(v/.28);N.muka(dt>.9?'sedih':'datar');W.asap(as,t,w('a1')-1,-.2,.3,-.95,{naik:.5,umur:.9,kuat:.55})}},
 {a:a('a2'),...servis([m.cvt],w('a2','habis'),[2.0,.9,.9],[1.45,.72,.35],[.1,.42,-.42])},
 {a:a('b1'),isi:[rm,A,m],cahaya:'sore',cam:[1.9,1.5,4.2],ke:[1.5,1.45,3.7],lihat:[.05,.9,0],f:(t,k,dt)=>{N.g.visible=false;m.di(.35,0,.1,-.5);const q=Math.max(0,Math.sin(dt*6));A.di(-.5,0,.25,.75).pose({bK:[-.95-q*.15,0,.1],bN:[-.95,0,-.1],sK:-.5,sN:-.5,pK:-q*.6,lK:q*.7,bdn:[.18,0,0],kpl:[.15,0,0]}).muka(t>w('b1','nggak')?'sedih':'datar').kedip(t)}},
 {a:a('b2'),...servis([m.aki],w('b2','habis'),[1.6,.95,1.3],[1.1,.8,.95],[0,.48,.12])},
 {a:a('c1'),isi:[kota,m],cam:[.25,1.35,2.9],ke:[0,1.3,2.2],lihat:[0,1.05,0],f:(t,k,dt)=>{naiki();const v=5*dt-k*k*2;kota.maju(v);m.di(0,0,0,0).putar(v/.28);const g=t>w('c1','goyang')-.1?Math.sin(t*34)*.13:Math.sin(t*20)*.02;m.st.rotation.y=g;m.g.rotation.z=g*.18;N.muka(t>w('c1','goyang')?'kaget':'datar');W.goyang=Math.abs(g)*.05}},
 {a:a('c2'),...servis([m.kom],w('c2','habis'),[1.3,1.35,1.75],[.9,1.2,1.35],[0,.86,.35])},
 {a:a('d1'),isi:[kota,m,hujan],cahaya:'hujan',cam:[1.8,1.2,-3.4],ke:[1.3,1.0,-2.7],lihat:[0,.75,0],f:(t,k,dt)=>{naiki();const v=6*dt;kota.maju(v);const s=u(t,w('d1','ban'),.35)*Math.sin((t-w('d1','ban'))*7)*.42;m.di(s*.3,0,0,s).putar(v/.28);m.g.rotation.z=-s*.5;N.muka('kaget');jt(t)}},
 {a:a('d2'),...servis([m.rb.b,m.rd.b],w('d2','habis'),[1.7,.75,-1.9],[1.35,.6,-1.5],[0,.32,-.45])},
 {a:a('e1'),isi:[st,h],cahaya:'studio',cam:[-.5,1.35,3.2],ke:[-.1,1.2,2.8],lihat:[0,1.15,0],f:(t,k,dt)=>{h.di(0,1.12,0,.18-k*.2,-.04).layar('pjk0',pajak(0));if(t>w('e1','mati'))W.goyang=Math.abs(getar(t,w('e1','mati'),6,40))*.03}},
 {a:a('e2'),isi:[st,h],cahaya:'studio',cam:[.1,1.2,2.8],ke:[.3,1.2,2.6],lihat:[0,1.15,0],f:(t,k)=>{const q=t>w('e2','habis');h.di(0,1.12,0,-.05-k*.08,-.04).layar(q?'pjk1':'pjk0',pajak(q))}},
 {a:a('f1'),isi:[kota,m,Asap],cam:[-2.5,1.2,2.4],ke:[-2.0,1.1,2.0],lihat:[0,.85,-.1],f:(t,k,dt)=>{naiki();const v=1.6*dt;kota.maju(v+9);m.di(Math.sin(t*50)*.012,0,0,0).putar(v/.28);N.muka('kaget');W.asap(as,t,w('f1')-1.2,0,.45,-.4,{naik:1.3,umur:1.1,kuat:.75,sebar:.7})}},
 {a:a('f1','turun'),...servis([m.mesin,m.cvt],w('f1','habis'),[2.1,1.15,1.2],[1.4,.85,.6],[0,.42,-.25])},
 {a:a('g1'),isi:[rm,A,m],cam:[0,1.5,4.8],ke:[0,1.45,3.9],lihat:[0,.95,0],f:t=>{N.g.visible=false;m.di(.45,0,0,-.6);A.di(-.55,0,.15,.12).pose({bK:[-.2,0,.2],bN:[-.2,0,-.2]}).muka(t>w('g1','dua')?'sedih':'senyum').kedip(t).napas(t)}},
 {a:a('s1'),foto:1},
 {a:a('s2'),isi:[rm,A,m],cahaya:'sore',cam:[1.7,1.3,3.1],ke:[1.3,1.2,2.6],lihat:[.1,.8,0],f:(t,k,dt)=>{N.g.visible=false;m.di(.3,Math.sin(t*50)*(t>w('s2','mesinnya')?.006:0),0,-.45);A.di(-.45,0,.35,1.0).pose({bK:[-1.0,0,.1],sK:-.45,bdn:[.2,0,0],kpl:[.2,0,0]}).muka('datar').kedip(t)}},
 {a:a('s3'),isi:[st,h],cahaya:'studio',cam:[.4,1.3,3.1],ke:[0,1.2,2.7],lihat:[0,1.15,0],f:(t,k)=>{h.di(0,1.12,0,-.2+k*.22,-.04).layar('pjk0',pajak(0))}},
 {a:a('s4'),isi:[bk,m,mek,A],cahaya:'dalam',cam:[.3,1.6,4.6],ke:[.1,1.5,4.0],lihat:[0,.95,0],f:t=>{N.g.visible=false;m.di(0,0,-.2,-Math.PI/2);mek.di(-.75,0,.55,.7).pose({bK:[-.9,0,.1],bN:[-.9,0,-.1],sK:-.5,sN:-.5,bdn:[.3,0,0],kpl:[.2,0,0]}).muka('datar').kedip(t);A.di(.85,0,.5,-.6).pose({bK:[-.5,0,-.35],bN:[-.5,0,.35],sK:-1.6,sN:-1.6}).muka('senyum').kedip(t+1)}},
 {a:a('z1'),foto:1}]);
 window.gambar=film})();
