// HP dipinjam, lalu WhatsApp-nya membelah jadi banyak salinan.
import {THREE,cl,L,u,eo,ei,io,back,acak,getar,mulai,rr,tulis} from 'dasar3d';
let D,K,hp=[],qr,sinar,merah,kunci,serpih=[],lantai,hijau;
window.siap=(async()=>{D=await mulai({latar:'#0c1f17',env:.32,kabut:[13,28]});const {S,M,mesh,kotak,grup,kanvas,stiker,spot,titik,w}=D;
  K={pinjam:w('h1','dipinjem'),bentar:w('h1','bentar'),foto:w('h2','foto'),bar:w('h2','barcode'),padahal:w('h3','padahal'),wa:w('h3','whatsapp'),ganda:w('h3','digandain')};
  lantai=mesh(new THREE.CircleGeometry(30,48),M('#123527',{roughness:.45,metalness:.2}),S,0,-3,0); lantai.rotation.x=-Math.PI/2;
  const isi=jahat=>(x,W,H)=>{const h=jahat?'#a5231c':'#1d7a4f';rr(x,0,0,W,H,46,jahat?'#2a0f12':'#efe9da');rr(x,0,0,W,190,46,h);rr(x,0,100,W,90,0,h);rr(x,36,62,92,92,46,'#ffc53d');tulis(x,jahat?'TOKO LO (2)':'Toko lo',156,130,56,'#fff',800,'left');
    const b=[['kiri',300,'Kak, pesan 10 ya'],['kanan',470,'Siap, transfer dulu'],['kiri',640,'Udah masuk ya']];b.forEach(([s,y,q],i)=>{const kn=s=='kanan';rr(x,kn?130:36,y,W-166,130,30,kn?(jahat?'#c4281f':'#bfe8c4'):(jahat?'#4a1a1c':'#fff'));tulis(x,q,(kn?130:36)+34,y+84,45,jahat?'#fff':'#14231b',600,'left')});rr(x,36,H-150,W-72,100,50,jahat?'#4a1a1c':'#fff');
    if(jahat){x.strokeStyle='#ffc53d';x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(170,880);x.lineTo(270,930);x.moveTo(W-170,880);x.lineTo(W-270,930);x.stroke();x.fillStyle='#ffc53d';x.beginPath();x.arc(235,985,26,0,7);x.arc(W-235,985,26,0,7);x.fill()}};
  const buat=(jahat)=>{const g=grup();kotak(2.5,4.9,.26,jahat?'#5a1512':'#17181d',g,0,0,0,{r:.13,m:{metalness:.6,roughness:.28}});const s=stiker(2.26,4.64,620,isi(jahat),g,0,0,.136);return g};
  for(let i=0;i<9;i++)hp.push(buat(i>0));
  qr=grup(); kotak(1.9,2.3,.09,'#fffaf0',qr,0,0,0,{r:.06}); stiker(1.7,2.1,420,(x,W,H)=>{const n=17,z=W/n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const f=(i,j)=>a>=i&&a<i+5&&b>=j&&b<j+5;const c=[[0,0],[12,0],[0,12]].find(([i,j])=>f(i,j));let on;if(c){const p=a-c[0],q=b-c[1];on=p==0||q==0||p==4||q==4||(p==2&&q==2)}else on=acak(a*31+b*7)>.5;if(on){x.fillStyle='#14231b';x.fillRect(a*z,b*z,z+.6,z+.6)}}tulis(x,'BAYAR DI SINI',W/2,H-20,48,'#1d7a4f')},qr,0,0,.05);
  sinar=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.08),new THREE.MeshBasicMaterial({color:'#7dffb0',transparent:true,toneMapped:false}));S.add(sinar);
  for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.11,.11,.03),new THREE.MeshBasicMaterial({color:i%2?'#ff5a3c':'#ffc53d',toneMapped:false}));S.add(m);serpih.push(m)}
  kunci=spot('#fff0d4',210,-4,7,8); merah=titik('#ff2a1c',0,0,1,-3,18); hijau=titik('#38e08a',30,3,2,3,14); titik('#ffc53d',14,-4,-1,3,12);
})();
window.gambar=t=>{const {R,S,C}=D; const m=eo(u(t,-.2,.8)), pj=io(u(t,K.pinjam-.1,.55)), blk=io(u(t,K.padahal-.05,.5)), G=t-K.ganda;
  const g0=hp[0]; g0.position.set(L(0,-.75,pj)*(1-blk),L(4,.1,m)+Math.sin(t*2)*.05+getar(t,.5,6,20)*.12,L(5,0,m)+Math.sin(pj*Math.PI)*1.1); g0.rotation.set(L(-1,0,m),L(2.6,.12,m)-pj*.45+blk*(.33+Math.PI*2)+Math.sin(t*1.4)*.05,L(.8,-.04,m)-pj*.08+blk*.1);
  const q=back(u(t,K.foto-.12,.4)), qk=ei(u(t,K.padahal-.05,.35)); qr.visible=q>0&&qk<1; qr.scale.setScalar(Math.max(.001,q)); qr.position.set(1.15+qk*4,-.1+Math.sin(t*2.3)*.06,1.1); qr.rotation.set(0,-.35,.08+qk);
  const sk=(t-K.foto)*2.1; sinar.visible=t>K.foto+.1&&qk<=0; sinar.position.set(1.15,-.1+Math.sin(sk*3.1)*.9,1.24); sinar.rotation.set(0,-.35,.08);
  // salinan: getar dulu di kata "WhatsApp", lalu menyebar di "digandain"
  const pre=u(t,K.wa,K.ganda-K.wa); g0.position.x+=Math.sin(t*58)*.05*pre*(G<0?1:0);
  const pos=[[-1.75,2.35,-1.4],[1.75,2.35,-1.4],[-1.95,-1.1,-1],[1.95,-1.1,-1],[0,3.5,-2.6],[-3.1,.8,-3],[3.1,.8,-3],[0,-2.6,-1.8]];
  for(let i=1;i<9;i++){const h=hp[i],a=pre>0&&G<0?pre*.16:0,k=back(u(t,K.ganda-.04+(i-1)*.055,.42));h.visible=pre>0; const p=pos[i-1]; const s=i%2?-1:1; h.position.set(g0.position.x+s*a*(1+i*.3)+p[0]*k,g0.position.y+(i%3-1)*a*.5+p[1]*k,g0.position.z-.02*i+p[2]*k+Math.sin(k*3.14)*.8); h.rotation.set(g0.rotation.x+Math.sin(t*2+i)*.05*k,L(g0.rotation.y%(Math.PI*2),-p[0]*.13,k),L(g0.rotation.z,-p[0]*.05,k)); h.scale.setScalar(L(.985,.74,k))}
  serpih.forEach((s,i)=>{const k=u(t,K.ganda-.02,.9),a=acak(i)*6.28,b=acak(i+70)-.3,v=3+acak(i+30)*4;s.visible=k>0&&k<1;s.position.set(Math.cos(a)*v*eo(k),b*v*eo(k)-k*k,1+Math.sin(a)*2*eo(k));s.rotation.set(t*6+i,t*5,i);s.scale.setScalar(1.3*(1-k))});
  const al=u(t,K.ganda-.03,.25); merah.intensity=al*170+pre*30; hijau.intensity=30*(1-al); kunci.intensity=210-al*70; S.background.set('#0c1f17').lerp(new THREE.Color('#3d0d0c'),al*.9); S.fog.color.copy(S.background); lantai.material.color.set('#123527').lerp(new THREE.Color('#4a1210'),al);
  const g=getar(t,K.ganda,5,48)*.17+getar(t,.45,8,40)*.05, mu=io(u(t,K.ganda-.1,.7)); C.position.set(Math.sin(t*.7)*.35+g,.5+g*.6,L(15,13.4,m)+mu*2.6-pre*.9*(1-mu)); C.lookAt(g*.4,.25+mu*.25,0); C.rotation.z+=g*.2; R.render(S,C)};
