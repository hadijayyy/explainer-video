// Ban pecah di tol: lima detik pertama.
import {dunia,THREE,L,cl,u,eo,io,back,getar,jatuh,rr,tulis,acak} from 'dunia';
window.siap=(async()=>{const W=await dunia(),{w,daftar:d,kotak,grup,sil,bola,M,mesh,pijar,papan}=W; const a=(b,k)=>w(b,k)-.06;
 const tl=d(W.jalan({tol:true,lebar:10.5,gunung:true})),mb=d(W.mobil({warna:'#e9e4d8'})),st=d(W.studio('#27474f'));
 const serp=grup();for(let i=0;i<22;i++){const q=kotak(.05+acak(i)*.13,.04,.07+acak(i+3)*.12,'#17191c',serp,0,0,0,{r:.01});q.userData.i=i}d(serp);const as=grup(),aw=W.awan(10,as,'#c9c9c9',.16);d(as);
 const sebar=(t,t0,x,z)=>serp.children.forEach((q,i)=>{const h=t-t0;q.visible=h>0&&h<1.6;q.position.set(x+(acak(i)-.2)*h*2.2,.35+h*(1.5+acak(i+9)*2)-4.5*h*h*.8,z-h*(3+acak(i+5)*7));q.rotation.set(h*9+i,h*7,i);if(q.position.y<.03)q.position.y=.03});
 // kabin: sudut pandang sopir (menghadap +z)
 const kb=grup();const hit=M('#23272c',{roughness:.8});kotak(1.9,.34,.5,hit,kb,0,.92,.95,{r:.12});kotak(1.9,.1,.3,'#2e343a',kb,0,1.09,.86,{r:.05});const pn=papan(.62,.2,620,(x,H,V)=>{rr(x,0,0,H,V,30,'#0d1418');tulis(x,'100',H*.3,V*.72,120,'#fff8ea');tulis(x,'km/jam',H*.62,V*.68,52,'#ffc531',600)},kb,-.4,1.03,.685,Math.PI);
 const sr=grup(kb,-.4,.98,.5);sr.rotation.x=.38;const rg=grup(sr);const mst=M('#15181b',{roughness:.6});mesh(new THREE.TorusGeometry(.21,.024,14,44),mst,rg);kotak(.4,.05,.03,mst,rg,0,0,0,{r:.015});kotak(.05,.2,.03,mst,rg,0,-.1,0,{r:.015});bola(.06,'#2e343a',rg,0,0,0,[1.1,.9,.5]);const mk=M('#d9a06f',{roughness:.55}),mj=M('#e8ac3a',{roughness:.8});const tg=[-1,1].map(q=>{const g=grup(rg,q*.21,.03,0);bola(.05,mk,g,0,0,-.02,[.9,1.2,1]);const l=W.kaps(.045,.34,mj,g,q*.05,-.12,-.3);l.rotation.set(1.05,0,q*.2);return g});for(const q of[-1,1]){const p=kotak(.09,1.2,.09,hit,kb,q*.98,1.55,.75,{r:.03});p.rotation.x=.5}kotak(2.0,.12,.2,hit,kb,0,2.0,.4,{r:.04});kotak(.3,.09,.04,'#15181b',kb,0,1.82,.62,{r:.03});d(kb);
 // pedal
 const pd=grup();const lt=mesh(new THREE.PlaneGeometry(4,4),M('#3a4148',{roughness:.95}),pd);lt.rotation.x=-Math.PI/2;const bk=kotak(4,2.4,.1,'#2a3036',pd,0,1.2,-.75,{r:.02});const pdl=(x,W1,H1,c)=>{const g=grup(pd,x,.92,-.62);sil(.025,.025,.62,'#8b9198',g,0,-.28,.1,{r:[-.3,0,0],m:{metalness:.7,roughness:.3}});const mt=M(c,{roughness:.5});kotak(W1,H1,.05,mt,g,0,-.6,.2,{r:.03}).rotation.x=-.45;for(let i=0;i<3;i++)kotak(W1*.8,.018,.03,'#1b1e22',g,0,-.52-i*.07,.2+(i-1)*-.03+.02,{r:.005}).rotation.x=-.45;g.userData.m=mt;return g};
 const kop=pdl(-.55,.26,.24,'#8b9198'),re=pdl(0,.36,.24,'#8b9198'),ga=pdl(.52,.18,.4,'#8b9198');const sep=grup(pd);kotak(.22,.17,.56,'#f0ece2',sep,0,0,0,{r:.08});kotak(.23,.05,.58,'#c23a2b',sep,0,-.075,0,{r:.02});W.kaps(.1,.6,'#2b3340',sep,0,.42,.16).rotation.x=.25;d(pd);
 const A=d(W.ryan()),B=d(W.orang({baju:'#c8505a',gaya:'hijab',rambut:'#7a2f45',s:.95})),C=d(W.orang({baju:'#4f8f7a',s:.68}));
 const seg=grup();for(let i=0;i<3;i++){const q=kotak(.72,.09,.04,M('#e5402f',{emissive:'#e5402f',emissiveIntensity:.4}),seg,Math.cos(i*2.094+Math.PI/2)*.0,0,0,{r:.02});const r=i*2.094;q.position.set(Math.sin(r)*.2,.32+Math.cos(r)*.2*-1+.0,0);q.rotation.z=r}kotak(.6,.04,.25,'#33383d',seg,0,.06,0,{r:.01});d(seg);
 const pint=grup();kotak(1.5,1.9,.1,'#e9e4d8',pint,0,1,0,{r:.05});const stk=papan(.86,.62,900,(x,H,V)=>{rr(x,0,0,H,V,30,'#fffdf5');x.fillStyle='#ffc531';x.fillRect(0,0,H,130);tulis(x,'TEKANAN BAN',H/2,94,84,'#20242a');tulis(x,'Depan  33 psi',H/2,300,96,'#20242a');tulis(x,'Belakang  33 psi',H/2,440,96,'#20242a');tulis(x,'Contoh. Ikuti stiker mobil lo.',H/2,580,46,'#8b8780',600)},pint,0,1.1,.06);d(pint);
 const kemps=(on)=>{const r=mb.roda[1];r.b.scale.set(on?1.18:1,1,on?.72:1);mb.g.rotation.z=on?-.035:0;mb.g.position.y=on?-.03:0};
 const lari=(t,v,o={})=>{tl.maju(t*v);mb.di(o.x??0,0,0,o.ry??0).putar(t*v/.33);mb.g.rotation.z=0;kemps(o.pecah);mb.hazard(t,!!o.hz)};
 const kabin=(t,v,put=0,gt=0)=>{tl.maju(t*v);kb.position.set(0,0,0);rg.rotation.z=put;tg.forEach(g=>g.visible=true);W.goyang=gt};
 const DP=w('h1','pecah'); const KC={utuh:1,isi:[tl,kb],jauh:1,fov:62,cam:[-.4,1.5,-.45],ke:[-.4,1.5,-.38],lihat:[-.4,1.12,.9]}, PC={isi:[pd],cahaya:'dalam',jauh:1.25,cam:[.4,1.7,2.0],ke:[.2,1.5,1.7],lihat:[0,.5,-.35]};
 const pedal=(on,c)=>{for(const [g,n]of[[kop,'k'],[re,'r'],[ga,'g']]){g.userData.m.color.set('#8b9198');g.userData.m.emissive.set('#000');g.rotation.x=0}const g={k:kop,r:re,g:ga}[on];g.userData.m.color.set(c);g.userData.m.emissive.set(c);g.userData.m.emissiveIntensity=.35;return g};
 window.gambar=W.film([
 {a:0,isi:[tl,mb],jauh:1.8,cam:[3.4,1.7,5.2],ke:[2.9,1.5,4.6],lihat:[0,.7,0],f:t=>lari(t,24)},
 {a:a('h1','seratus'),...KC,f:t=>kabin(t,26)},
 {a:a('h1','ban')-.05,isi:[tl,mb,serp,as],jauh:1.2,cam:[3.0,.75,2.9],ke:[2.6,.7,2.6],lihat:[.7,.45,1.1],f:t=>{const p=t>DP;lari(t,24,{pecah:p,ry:p?-.04*Math.sin((t-DP)*9):0});sebar(t,DP,.95,1.28);W.asap(aw,t,p?DP-.6:t+9,.95,.3,1.0,{naik:.7,umur:.7});W.goyang=Math.abs(getar(t,DP,5,40))*.08}},
 {a:a('h2'),...PC,f:t=>{const g=pedal('r','#e5402f'),k=u(t,w('h2','injek'),.15);g.rotation.x=k*.3;sep.position.set(0,.5+(1-k)*.35,.0+(1-k)*.3)}},
 {a:a('h2','itu'),isi:[tl,mb,as],jauh:1.7,cam:[2.4,2.0,-4.8],ke:[2.0,1.8,-4.2],lihat:[0,.8,0],f:(t,k,dt)=>{lari(t,18,{pecah:1,x:-k*.8,ry:-.7*io(cl(k*1.4))});mb.g.rotation.z=.75*io(cl((k-.35)/.65));mb.g.position.y=.5*Math.sin(cl((k-.35)/.65)*1.5);W.asap(aw,t,w('h2','itu')-1,.5,.2,-1.2,{sebar:1.6});W.goyang=.02}},
 {a:a('h3'),foto:1},
 {a:a('a1'),...KC,f:t=>{kabin(t,24,Math.sin(t*23)*.05,.008)}},
 {a:a('a1','mobil'),isi:[tl,mb],jauh:1.6,cam:[0,3.6,-5.2],ke:[0,3.2,-4.6],lihat:[0,.5,1.4],f:(t,k,dt)=>{lari(t,22,{pecah:1,x:k*.9,ry:.12*Math.sin(k*3.1)})}},
 {a:a('a2'),...KC,f:t=>kabin(t,22,Math.sin(t*19)*.03,.006)},
 {a:a('a2','jangan'),isi:[tl,mb,as],jauh:2,cam:[-3.0,1.6,4.6],ke:[-2.6,1.4,4.0],lihat:[0,.6,0],f:(t,k,dt)=>{lari(t,20,{pecah:1,x:.5-io(k)*1.6,ry:-.55*Math.sin(cl(k*1.3)*3.1)});mb.g.rotation.z=.16*Math.sin(cl(k*1.3)*3.1);W.asap(aw,t,w('a2')-1,.4,.2,-1.4,{sebar:1.4})}},
 {a:a('b1'),...PC,cam:[.8,1.7,2.0],ke:[.6,1.5,1.7],lihat:[.35,.5,-.35],f:t=>{const g=pedal('g','#22a861'),k=eo(u(t,w('b1','angkat'),.4));g.rotation.x=(1-k)*.25;sep.position.set(.52,.5+k*.5,.0+k*.3)}},
 {a:a('b1','biarin'),isi:[tl,mb],jauh:1.8,cam:[3.2,1.5,4.6],ke:[2.8,1.3,4.0],lihat:[0,.6,0],f:(t,k)=>lari(t,16-k*4,{pecah:1})},
 {a:a('c1'),...PC,cam:[-.4,1.7,2.0],ke:[-.2,1.5,1.7],f:t=>{const g=pedal('r','#e5402f'),k=u(t,w('c1','rem'),.2);g.rotation.x=k*.12;sep.position.set(0,.5+(1-k)*.3,.05+(1-k)*.25)}},
 {a:a('c1','bebannya'),isi:[tl,mb,as],jauh:2.1,cam:[3.4,1.0,3.4],ke:[3.0,.9,3.0],lihat:[0,.6,.4],f:(t,k,dt)=>{lari(t,14,{pecah:1,ry:-.5*io(k)});mb.g.rotation.x=.07*eo(cl(k*3));mb.rem.forEach(q=>q.material.emissiveIntensity=2.5);W.asap(aw,t,w('c1')-1,.8,.2,.6,{sebar:1.2})}},
 {a:a('d1'),...PC,cam:[-.9,1.7,2.3],ke:[-.75,1.5,2.0],lihat:[-.45,.55,.15],f:t=>{const g=pedal('k','#e5402f');g.rotation.x=0;sep.position.set(-.55,.95+Math.sin(t*3)*.03,.3)}},
 {a:a('d2'),isi:[tl,mb],jauh:1.9,cam:[2.2,1.3,-4.6],ke:[1.8,1.2,-4.0],lihat:[0,.7,1],f:t=>{lari(t,26,{pecah:1});W.goyang=.014}},
 {a:a('e1'),isi:[tl,mb],jauh:1.6,cam:[-1.2,3.0,-5.6],ke:[-.4,2.6,-5.0],lihat:[2.2,.6,1.2],f:(t,k,dt)=>{lari(0,0,{pecah:1,x:io(k)*3.9,ry:.22*Math.sin(k*3.1),hz:0});tl.maju(dt*9-k*k*4);mb.putar((dt*9-k*k*4)/.33);mb.rem.forEach(q=>q.material.emissiveIntensity=Math.sin(t*8)>0?2.5:.3)}},
 {a:a('e2'),isi:[tl,mb],jauh:1.5,cam:[1.2,1.5,-5.4],ke:[1.5,1.4,-4.8],lihat:[3.6,.7,0],f:t=>{lari(0,0,{pecah:1,x:3.9,hz:1});mb.hazard(t,1)}},
 {a:a('e2','pasang'),isi:[tl,mb,seg],jauh:1.4,cam:[2.2,1.2,-7.4],ke:[2.5,1.1,-6.9],lihat:[3.8,.6,-3.6],f:t=>{lari(0,0,{pecah:1,x:3.9});mb.hazard(t,1);seg.position.set(3.8,0,-4.4);seg.rotation.y=Math.PI}},
 {a:a('e2','terus'),isi:[tl,mb,A,B,C],jauh:1.3,cam:[3.2,1.6,3.6],ke:[3.7,1.5,3.1],lihat:[6.0,.95,-1.2],f:t=>{lari(0,0,{pecah:1,x:3.6});mb.hazard(t,1);A.di(6.5,0,-1.2,-1.0).pose({}).muka('datar').kedip(t);B.di(6.5,0,-2.0,-1.0).pose({}).muka('datar').kedip(t+1);C.di(6.4,0,-.5,-1.0).pose({}).muka('datar').kedip(t+2)}},
 {a:a('f1'),isi:[tl,mb],jauh:1.9,cam:[2.3,.8,2.7],ke:[2.0,.7,2.3],lihat:[.8,.4,1.2],f:t=>{lari(0,0,{})}},
 {a:a('f1','ukurannya'),isi:[st,pint],cahaya:'studio',jauh:1.9,cam:[.5,1.3,2.0],ke:[.2,1.2,1.7],lihat:[0,1.08,0]},
 {a:a('z1'),foto:1}]);})();
