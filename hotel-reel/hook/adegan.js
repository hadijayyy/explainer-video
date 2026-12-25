// Hotel mewah yang ternyata cuma papan: roboh pas "nggak ada".
import {THREE,cl,L,u,eo,ei,io,back,acak,getar,jatuh,mulai,rr,tulis} from 'dasar3d';
let D,K,papan,koper,debu=[],lampuJ=[],neon,lt,matahari,struk,palem=[],kaki;
window.siap=(async()=>{D=await mulai({latar:'#f0a35e',env:.5,kabut:[20,46]});const {S,M,mesh,kotak,grup,stiker,spot,titik,w}=D;
  K={sampai:w('h1','sampai'),hotel:w('h1','hotelnya'),koper:w('h2','kopernya'),turun:w('h2','turun'),resep:w('h3','resepsionisnya'),nggak:w('h3','nggak'),ada:w('h3','ada')};
  const tn=mesh(new THREE.CircleGeometry(40,48),M('#e8c48c',{roughness:.95}),S); tn.rotation.x=-Math.PI/2; const jl=mesh(new THREE.PlaneGeometry(3,18),M('#c96f4a',{roughness:.9}),S,0,.01,8); jl.rotation.x=-Math.PI/2;
  // gurun kosong di belakang
  for(let i=0;i<7;i++){const a=mesh(new THREE.SphereGeometry(3+acak(i)*2.4,24,16),M('#d99a5e',{roughness:1}),S,-15+i*5,-1.7,-14-acak(i+5)*5);a.scale.y=.6} mesh(new THREE.SphereGeometry(1.6,32,24),new THREE.MeshBasicMaterial({color:'#fff0c9',toneMapped:false,fog:false}),S,2.6,7.2,-22);
  papan=grup(S,0,0,-.6); const pm=M('#fff2df',{roughness:.7}); kotak(5.2,6.2,.22,pm,papan,0,3.1,0); kotak(5.6,.35,.5,'#7a2f4a',papan,0,6.3,.08); kotak(5.4,.18,.4,'#7a2f4a',papan,0,1.95,.1);
  for(let y=0;y<3;y++)for(let x=0;x<4;x++){const g=grup(papan,-1.8+x*1.2,2.75+y*1.15,.12);kotak(.74,.8,.07,'#7a2f4a',g,0,0,0);const j=mesh(new THREE.PlaneGeometry(.58,.64),new THREE.MeshBasicMaterial({color:'#ffd98a',toneMapped:false}),g,0,0,.045);j.castShadow=false;lampuJ.push(j);kotak(.03,.64,.03,'#7a2f4a',g,0,0,.05);kotak(.84,.09,.2,'#e79a3c',g,0,-.44,.06)}
  kotak(1.8,1.75,.08,'#7a2f4a',papan,0,.88,.12); for(const s of[-1,1]){const p=mesh(new THREE.PlaneGeometry(.74,1.5),new THREE.MeshBasicMaterial({color:'#ffe3a8',toneMapped:false}),papan,s*.41,.82,.17);p.castShadow=false;mesh(new THREE.SphereGeometry(.06,12,10),M('#e8ac3a',{metalness:.8,roughness:.2}),papan,s*.1,.8,.22);const t=mesh(new THREE.CylinderGeometry(.13,.15,1.85,20),M('#fffaf0'),papan,s*1.15,.93,.4)}
  const kn=kotak(2.8,.16,1.1,'#c62f4a',papan,0,1.95,.6); 
  neon=grup(papan,0,7.05,.1); kotak(4.2,1.15,.2,'#c62f4a',neon,0,0,0,{r:.1}); stiker(4,1,900,(x,W,H)=>{tulis(x,'HOTEL ★★★★★',W/2,H/2+34,100,'#fff6dc')},neon,0,0,.115); for(const s of[-1,1])kotak(.1,.5,.1,'#7a2f4a',neon,s*1.5,-.7,0);
  // rangka kayu di belakang papan
  for(const s of[-1,1]){kotak(.16,6,.16,'#a8743f',papan,s*2.1,3,-.2);const m=kotak(.13,4.4,.13,'#a8743f',papan,s*2.1,2,-1.05);m.rotation.x=.42} for(const y of[1.2,3.2,5.2])kotak(4.6,.16,.16,'#a8743f',papan,0,y,-.22); stiker(4.4,1.6,700,(x,W,H)=>{tulis(x,'PROPERTI',W/2,150,120,'#7a4a2a')},papan,0,4.1,-.13).rotation.y=Math.PI;
  for(const s of[-1,1]){const g=grup(S,s*3,0,1.1);mesh(new THREE.CylinderGeometry(.4,.3,.6,24),M('#c62f4a'),g,0,.3,0);mesh(new THREE.CylinderGeometry(.06,.09,1.9,12),M('#8a5a33'),g,0,1.4,0);const d=grup(g,0,2.3,0);for(let i=0;i<8;i++){const r=grup(d);r.rotation.y=i*.785;const b=mesh(new THREE.SphereGeometry(.55,14,8),M('#2f8a5b'),r,.5,-.05,0);b.scale.set(1,.1,.26);b.rotation.z=-.35}palem.push(d)}
  // koper
  koper=grup(S); const km=M('#2f6f93',{roughness:.35}); kotak(1.35,1.75,.62,km,koper,0,1.05,0,{r:.16}); for(let i=0;i<4;i++)kotak(.05,1.45,.66,'#255a78',koper,-.45+i*.3,1.05,0,{r:.02}); for(const s of[-1,1]){kotak(.05,.8,.05,'#c9d3da',koper,s*.3,2.2,-.1);mesh(new THREE.SphereGeometry(.1,14,10),M('#1d2026'),koper,s*.5,.1,.15)} kotak(.7,.1,.1,'#1d2026',koper,0,2.6,-.1); stiker(.55,.55,200,(x,W,H)=>{x.fillStyle='#ffc53d';x.beginPath();x.arc(100,100,96,0,7);x.fill();tulis(x,'LIBUR',100,118,52,'#251a2b')},koper,.25,1.35,.335).rotation.z=.2;
  // struk booking
  struk=grup(S); kotak(1.7,2.25,.05,'#fffaf0',struk,0,0,0,{r:.04}); stiker(1.6,2.1,480,(x,W,H)=>{rr(x,0,0,W,110,0,'#2f7a55');tulis(x,'BOOKING',W/2,76,64,'#fff');tulis(x,'LUNAS',W/2,270,118,'#2f7a55');for(let i=0;i<4;i++)rr(x,50,350+i*58,i==3?210:380,22,11,'#cbbfa9')},struk,0,0,.03);
  for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,12,9),new THREE.MeshStandardMaterial({color:'#f3d7a8',transparent:true,roughness:1,depthWrite:false}));S.add(m);debu.push(m)}
  matahari=spot('#ffe0b0',420,-6,10,9,{sudut:.7}); matahari.target.position.set(0,2,0); titik('#ff7a9a',20,4,4,5,18); lt=titik('#ffcf80',16,0,2.4,2.4,9);
})();
window.gambar=t=>{const {R,S,C}=D; const A=K.nggak-.12, k=ei(u(t,A,.62)), kena=A+.62; const goyang=getar(t,K.resep+.35,2.2,16)*.018*u(t,K.resep+.3,.2);
  papan.rotation.x=goyang-(Math.PI/2-.06)*k+(t>kena?Math.abs(getar(t,kena,7,24))*.05:0); papan.rotation.z=goyang*.5;
  const mt=t>A-.5&&acak(Math.floor(t*20))>.6; lampuJ.forEach((j,i)=>{const on=t>.1+i*.05&&!mt&&k<.05;j.material.color.set(on?'#ffd98a':'#5a3a46')}); lt.intensity=k>.05?0:mt?5:18; neon.rotation.z=getar(t,A-.45,3,20)*.05;
  // koper jatuh dari atas
  const kj=u(t,K.koper-.1,.62); koper.visible=kj>0; const j=jatuh(kj); koper.position.set(-1.05,L(7,0,j),3.6); koper.rotation.set(0,.35+(1-kj)*2.6,(1-j)*.5+getar(t,kena,5,30)*.16); const sq=getar(t,K.koper+.12,9,34)*.1; koper.scale.set(1+sq,1-sq,1+sq);
  const ks=back(u(t,K.turun-.02,.4)), hc=u(t,K.ada+.02,.5); struk.scale.setScalar(Math.max(.001,ks)); struk.position.set(1.15,2+Math.sin(t*2.4)*.07-ei(hc)*3.2,3.9); struk.rotation.set(-.05-hc*1.2,-.22+Math.sin(t*1.6)*.1,-.07+hc*1.4);
  debu.forEach((m,i)=>{const a=acak(i)*6.28,v=2+acak(i+9)*4.5,q=u(t,kena-.03+acak(i+3)*.06,1.5);m.visible=q>0&&q<1;m.position.set(Math.cos(a)*v*eo(q)*1.1,.3+q*1.3*acak(i+30),-3.4+Math.sin(a)*v*eo(q)*.8);m.scale.setScalar(.5+eo(q)*2.2);m.material.opacity=.75*(1-q)**1.4}); palem.forEach((p,i)=>{p.rotation.z=Math.sin(t*1.7+i)*.05+getar(t,kena,2.6,18)*.18});
  const d=eo(u(t,0,1.4)), e=io(u(t,K.koper-.15,.9)), f=io(u(t,kena-.2,1.1)), g=getar(t,K.koper+.13,9,44)*.09+getar(t,kena,5,46)*.26; C.position.set(L(-3.4,.3,d)+Math.sin(t*.6)*.18+g,L(1.1,2.7,d)+e*.15+g*.7,L(16,20,d)-e*1.2-f*1.2); C.lookAt(g*.4,L(4.8,4.35,d)-e*.5-f*.6,0); C.rotation.z+=g*.15; R.render(S,C)};
