// Ruang tamu kosong: air masuk, perabot ngambang, listrik masih nyala.
import {THREE,cl,L,u,eo,io,back,acak,getar,mulai,rr,tulis} from 'dasar3d';
let D,K,air,sofa,tv,tvL,meja,ember,sandal=[],hujan,lampu,percik=[],busur=[],lampuListrik,kilat,strip,layar,riak;
window.siap=(async()=>{D=await mulai({latar:'#0d1a24',env:.22,kabut:[14,30]});const {S,M,mesh,kotak,grup,stiker,spot,titik,w}=D;
  K={kosong:w('h2','kosong'),masuk:w('h3','masuk'),listrik:w('h3','listriknya'),nyala:w('h3','nyala')};
  // kotak ruangan
  kotak(6.4,.3,5,'#8a6a4c',S,0,-.15,0); for(let i=0;i<7;i++)kotak(6.2,.02,.03,'#6d5038',S,0,.01,-2.2+i*.7);
  kotak(6.4,5,.25,'#d9c7a3',S,0,2.4,-2.5); kotak(.25,5,5,'#c9b48e',S,-3.2,2.4,0); kotak(.25,5,5,'#c9b48e',S,3.2,2.4,0);
  const at=grup(S,0,4.95,0); for(const s of[-1,1]){const a=kotak(4.1,.22,5.7,'#a5402c',at,s*1.75,.72,0);a.rotation.z=-s*.42}
  // jendela
  kotak(1.9,1.7,.1,'#fffaf0',S,1.35,3.1,-2.36); const jd=mesh(new THREE.PlaneGeometry(1.65,1.45),new THREE.MeshBasicMaterial({color:'#24465c'}),S,1.35,3.1,-2.3); jd.castShadow=false; kotak(.08,1.5,.08,'#fffaf0',S,1.35,3.1,-2.27); kotak(1.7,.08,.08,'#fffaf0',S,1.35,3.1,-2.27); window._jd=jd;
  // foto keluarga (siluet)
  kotak(.95,.75,.08,'#5b3d22',S,-1.9,3.35,-2.34); stiker(.8,.6,300,(x,W,H)=>{rr(x,0,0,W,H,0,'#f3e6cc');for(const[a,s]of[[90,1],[205,1.1],[150,.7]]){x.fillStyle='#3b5b6b';x.beginPath();x.arc(a,H-70*s-45,28*s,0,7);x.fill();rr(x,a-42*s,H-75*s,84*s,90,30,'#3b5b6b')}},S,-1.9,3.35,-2.28);
  // tv di atas rak
  meja=grup(S,-1.35,0,-1.75); kotak(2.5,.62,.85,'#7a4a2a',meja,0,.33,0); for(const s of[-1,1])kotak(1.1,.42,.05,'#93603a',meja,s*.6,.33,.43);
  tv=grup(meja,0,.64,0); kotak(2.05,1.25,.14,'#15171c',tv,0,.82,0); kotak(.7,.08,.4,'#15171c',tv,0,.05,0); kotak(.12,.24,.1,'#15171c',tv,0,.16,0);
  layar=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.1),new THREE.MeshBasicMaterial({color:'#7fd0ff',toneMapped:false})); layar.position.set(0,.82,.08); tv.add(layar);
  stiker(1.9,1.1,500,(x,W,H)=>{x.globalAlpha=.9;tulis(x,'♪ ♪ ♪',W/2,H/2+20,80,'#fff')},tv,0,.82,.09);
  // sofa
  sofa=grup(S,1.5,0,-.6); const sm=M('#d98a2b',{roughness:.85}); kotak(2.1,.5,1,sm,sofa,0,.4,0,{r:.16}); kotak(2.1,.95,.34,sm,sofa,0,.85,-.42,{r:.16}); for(const s of[-1,1])kotak(.34,.75,1.05,sm,sofa,s*1.05,.55,0,{r:.15}); kotak(.55,.5,.2,'#f6ead0',sofa,-.45,.88,-.12,{r:.1}).rotation.set(-.25,.1,.2);
  // stop kontak kabel di lantai
  strip=grup(S,-.35,.08,.95); kotak(1.5,.14,.36,'#fffaf0',strip,0,.05,0); for(let i=0;i<4;i++){kotak(.2,.03,.2,'#2a2f36',strip,-.54+i*.32,.13,0);if(i<3)kotak(.17,.2,.17,['#1d2026','#c4281f','#1d2026'][i],strip,-.54+i*.32,.23,0)}
  mesh(new THREE.SphereGeometry(.055,16,12),new THREE.MeshBasicMaterial({color:'#ff4a2a',toneMapped:false}),strip,.66,.15,0);
  const kabel=(pts,c)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),50,.035,8),M(c),S); kabel([[-.88,.33,.95],[-.95,.6,.7],[-1.5,.1,.2],[-1.2,.1,-.8],[-1.1,.9,-1.6]],'#1d2026'); kabel([[.4,.13,.95],[1.2,.06,1.2],[2.3,.06,.7],[3,.5,.2],[3.05,1,.1]],'#fffaf0'); kabel([[-.56,.33,.95],[-.3,.55,1.2],[-1.6,.06,1.5],[-2.6,.1,.8],[-2.7,.8,-.6]],'#c4281f');
  // kipas angin
  const kp=grup(S,-2.65,0,-.7); mesh(new THREE.CylinderGeometry(.34,.38,.08,28),M('#e9edf0'),kp,0,.06,0); mesh(new THREE.CylinderGeometry(.04,.04,1.3,12),M('#e9edf0'),kp,0,.7,0); mesh(new THREE.TorusGeometry(.42,.03,10,36),M('#2f7f95'),kp,0,1.6,.1); const bl=grup(kp,0,1.6,.1); for(let i=0;i<3;i++){const b=kotak(.2,.4,.02,'#7cc3d4',bl,0,0,0);b.geometry.translate(0,.2,0);b.rotation.z=i*2.094} window._bl=bl;
  // benda ngambang
  for(let i=0;i<2;i++){const g=grup(S,.45+i*.4,.06,1.75+i*.12);kotak(.24,.07,.55,'#2f7f95',g,0,0,0,{r:.1});kotak(.26,.05,.09,'#fffaf0',g,0,.07,-.08);sandal.push(g)}
  ember=grup(S,2.25,0,1.35); mesh(new THREE.CylinderGeometry(.34,.25,.55,28,1,true),M('#c4281f',{side:2}),ember,0,.29,0); mesh(new THREE.CylinderGeometry(.25,.25,.03,28),M('#c4281f'),ember,0,.03,0);
  // air
  const g=new THREE.PlaneGeometry(6.2,5.4,60,50); g.rotateX(-Math.PI/2); air=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:'#7a6a45',roughness:.12,metalness:.1,transparent:true,opacity:.84,envMapIntensity:3})); air.receiveShadow=true; S.add(air); riak=g.attributes.position.array.slice();
  const dp=new THREE.Mesh(new THREE.BoxGeometry(6.2,1,.02),new THREE.MeshStandardMaterial({color:'#5d5134',transparent:true,opacity:.8,roughness:.3})); dp.position.z=2.7; S.add(dp); window._dp=dp;
  // hujan di luar + percikan
  hujan=new THREE.InstancedMesh(new THREE.BoxGeometry(.014,.5,.014),new THREE.MeshBasicMaterial({color:'#a9cfe2',transparent:true,opacity:.5}),240); S.add(hujan);
  for(let i=0;i<46;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.035,.035,.13),new THREE.MeshBasicMaterial({color:i%3?'#ffe27a':'#ffffff',toneMapped:false}));S.add(p);percik.push(p)}
  for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:'#bfefff',toneMapped:false}));S.add(l);busur.push(l)}
  lampu=spot('#ffdca8',150,-.6,4.4,3.6,{sudut:.8}); lampu.target.position.set(0,.5,-.6); tvL=titik('#6fc6ff',10,-1.35,1.6,-.7,7); lampuListrik=titik('#9fe6ff',0,-.35,.7,1.1,9); kilat=titik('#bcd9ff',0,2,6,6,30); titik('#ffb469',9,2.4,3.3,.8,8);
})();
const o=new THREE.Object3D();
window.gambar=t=>{const {R,S,C}=D; const naik=io(u(t,K.masuk-.55,2.3)), h=L(-.12,1.02,naik), aw=u(t,K.masuk-.5,.4); air.visible=window._dp.visible=naik>0; air.position.y=h; window._dp.scale.y=Math.max(.001,h+.02); window._dp.position.y=(h)/2;
  const p=air.geometry.attributes.position; for(let i=0;i<p.count;i++){const x=riak[i*3],z=riak[i*3+2];p.array[i*3+1]=(Math.sin(x*2.1+t*4.4)*.035+Math.sin(z*2.7-t*3.6+x)*.03+Math.sin(x*5+z*4+t*7)*.012)*aw+Math.max(0,1-Math.abs(z-(2.8-u(t,K.masuk-.55,.9)*6))/.7)*.32*(1-u(t,K.masuk+.35,.4))*aw}p.needsUpdate=true;air.geometry.computeVertexNormals();
  const apung=(g,dasar,f,a=.05)=>{const y=Math.max(dasar,h-f);const k=cl((h-f-dasar)*6);g.position.y=y+Math.sin(t*3+g.position.x*3)*a*k;g.rotation.z=Math.sin(t*2.2+g.position.x)*.09*k;g.rotation.x=Math.cos(t*1.9+g.position.z)*.06*k;return k};
  const ks=apung(sofa,0,.42); sofa.rotation.y=ks*-.3*u(t,K.masuk+.4,2); sandal.forEach((g,i)=>{const k=apung(g,.06,-.02);g.position.x=.45+i*.4+k*(.35+i*.5)*u(t,K.masuk,2.6);g.rotation.y=k*(t-K.masuk)*(.5+i*.4)}); apung(ember,0,.2,.07); ember.rotation.z+=cl((h-.2)*3)*.3;
  const setrum=t>K.listrik-.1?u(t,K.listrik-.1,.15):0, kedip=setrum*(acak(Math.floor(t*22))>.42?1:.12); const besar=u(t,K.nyala-.05,.12);
  strip.position.y=Math.max(.08,Math.min(h-.02,.62)); lampuListrik.position.y=strip.position.y+.6; lampuListrik.intensity=kedip*(45+besar*70);
  layar.material.color.setHSL(.55+.05*Math.sin(t*3),.8,setrum?(kedip>.5?.72:.3):.66+.06*Math.sin(t*11)); tvL.intensity=setrum?kedip*16:10+Math.sin(t*9)*2; lampu.intensity=150*(setrum?.45+.55*acak(Math.floor(t*18)):1); window._bl.rotation.z=t*19;
  percik.forEach((m,i)=>{const T=.42+acak(i)*.4,k=((t-K.listrik+acak(i+7)*T)%T)/T,a=acak(i+20)*6.28,v=1+acak(i+40)*2.1;m.visible=t>K.listrik-.05&&t>K.listrik+acak(i+7)*.4;m.position.set(-.35+Math.cos(a)*v*k*.85+(acak(i+3)-.5)*1.1,strip.position.y+.2+v*k*1.5-k*k*2.6,.95+Math.sin(a)*v*k*.6);m.scale.setScalar((1-k)*(1+besar*.8));m.lookAt(-.35,strip.position.y,.95)});
  busur.forEach((m,i)=>{m.visible=kedip>.5;if(!m.visible)return;const s=Math.floor(t*24)*7+i*31,a=-1+i*.5,ps=[];for(let j=0;j<7;j++)ps.push(new THREE.Vector3(-.35+a*.55+j/6*a*1.1+(acak(s+j)-.5)*.3,strip.position.y+.15+Math.sin(j/6*3.14)*(.5+acak(s)*.6)+(acak(s+j+50)-.5)*.2,.95+(acak(s+j+90)-.5)*.5));m.geometry.dispose();m.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps,false,'catmullrom',.1),24,.02+besar*.012,5)});
  const kl=getar(t,.55,9,0.0001)||0; const kk=a=>t>=a?Math.exp(-(t-a)*8)*(acak(Math.floor(t*30))>.3?1:.4):0, ki=kk(.45)+kk(K.kosong+.1)*.9+kk(K.nyala)*.7; kilat.intensity=ki*260; window._jd.material.color.set('#24465c').lerp(new THREE.Color('#e8f4ff'),cl(ki)); S.background.set('#0d1a24').lerp(new THREE.Color('#5a7a92'),cl(ki)*.7); S.fog.color.copy(S.background);
  for(let i=0;i<240;i++){const a=acak(i),b=acak(i+300),c=acak(i+600);const y=((b*12-t*(13+a*4))%12+12)%12-1;let x=(a-.5)*13,z=-4+c*9;if(Math.abs(x)<3.6&&z<3.1)x=x<0?x-3.6:x+3.6;o.position.set(x,y,z);o.rotation.z=.06;o.updateMatrix();hujan.setMatrixAt(i,o.matrix)}hujan.instanceMatrix.needsUpdate=true;
  const d=eo(u(t,0,1.6)), e=io(u(t,K.masuk-.2,2.4)), g=getar(t,K.listrik,6,52)*.06+getar(t,K.nyala,5,48)*.13; C.position.set(L(3.6,.9,d)-e*1+g,L(5,3.1,d)-e*.95+g*.6,L(15.5,12.6,d)-e*2.7); C.lookAt(L(0,-.15,e)+g*.4,L(2.35,1.75,e),0); C.rotation.z+=g*.2; R.render(S,C)};
