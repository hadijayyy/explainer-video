// Gaya "cek dulu": latar hitam-kuning, presenter kartun ber-hoodie, layar asli yang disorot, 4 langkah.
// const D=cekdulu(P,{judul}); lalu D.hook(...), D.adegan(...), D.langkah(...), D.rekap(...), D.tutup(...), D.selesai()
import fs from 'fs'; import path from 'path'; import {kit} from './kit.mjs';
const W0={tinta:'#0c0e14',kertas:'#f1ede4',emas:'#f6c445',merah:'#ff4d3d',hijau:'#46d18a',aktif:'#f6c445',kartu:'#161b26'};
export const S=(x,y,e='')=>`style="left:${x}px;top:${y}px;${e}"`;

/** Presenter SVG. pose: tunjuk | buka | satu | diam | pegang. alis: biasa | galak | kaget. benda: SVG di tangan kanan (titik 0,0 = telapak). penuh:1 = badan utuh */
export function bocah(id,{pose='tunjuk',alis='biasa',benda='',penuh=0,lirik=0}={}){
  const K='#0b0d13',kulit='#d99a6c',kulit2='#c07f55',rb='#43291f',rb2='#6d4735',bj='#2c4c8c',bj2='#1e3769',tali='#f0b23c';
  const G=`stroke="${K}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"`;
  const lengan=d=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="112" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${bj}" stroke-width="92" stroke-linecap="round" stroke-linejoin="round"/>`;
  const jari=(x1,y1,x2,y2,w=25)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K}" stroke-width="${w+17}" stroke-linecap="round"/>`;
  const jari2=(x1,y1,x2,y2,w=25)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${kulit}" stroke-width="${w}" stroke-linecap="round"/>`;
  const J=(...a)=>a.map(q=>jari(...q)).join('')+'%'+a.map(q=>jari2(...q)).join('');
  const susun=(js,telapak)=>{const [b,i]=js.split('%');return b+telapak+i};
  const bulat=`<ellipse cx="0" cy="0" rx="42" ry="40" fill="${kulit}" ${G}/>`;
  const tTunjuk=susun(J([-4,-24,-8,-112,30]),bulat)+`<path d="M-26 6Q-4 -8 22 4M-20 22Q0 12 22 20" fill="none" stroke="${kulit2}" stroke-width="7" stroke-linecap="round"/>`;
  const tBuka=susun(J([-22,-18,-50,-78],[-6,-24,-16,-98],[12,-22,20,-94],[28,-12,52,-70],[32,8,70,-14]),bulat);
  const tGenggam=bulat+`<path d="M-30 -8H20M-32 10H18" stroke="${kulit2}" stroke-width="7" stroke-linecap="round"/>`;
  const T=(x,y,r,isi,n)=>`<g id="${id}-t${n}"><g transform="translate(${x} ${y}) rotate(${r})">${isi}</g></g>`;
  const kiri={tunjuk:lengan('M216 640Q130 800 100 640')+T(96,548,-6,tTunjuk,1), satu:lengan('M216 640Q130 800 100 640')+T(94,548,-8,tBuka,1), buka:lengan('M216 640Q130 800 100 640')+T(94,548,-8,tBuka,1)}[pose]??lengan('M210 640Q170 760 176 900')+T(178,980,0,bulat,1);
  const kanan=pose=='buka'?lengan('M504 640Q590 800 620 640')+T(626,548,8,`<g transform="scale(-1 1)">${tBuka}</g>`,2)
    :pose=='pegang'||benda?lengan('M504 640Q640 790 520 800')+`<g id="${id}-t2"><g transform="translate(470 770)">${benda}</g><g transform="translate(482 800)">${tGenggam}</g></g>`
    :lengan('M510 640Q550 760 544 900')+T(542,980,0,bulat,2);
  const A={biasa:['M262 250Q292 232 322 246','M398 246Q428 232 458 250'],galak:['M262 236Q296 240 328 262','M392 262Q424 240 458 236'],kaget:['M262 232Q292 206 322 222','M398 222Q428 206 458 232']}[alis];
  const mata=x=>`<circle cx="${x}" cy="300" r="33" fill="#fff" ${G} stroke-width="8"/><circle cx="${x+lirik}" cy="302" r="16" fill="${K}"/><circle cx="${x+lirik+6}" cy="295" r="5.5" fill="#fff"/>`;
  return `<svg id="${id}" class="bocah" viewBox="0 0 720 ${penuh?1560:1000}" xmlns="http://www.w3.org/2000/svg">
${penuh?`<path d="M250 1080H350V1470H250ZM370 1080H470V1470H370Z" fill="#4a4d57" ${G}/><path d="M228 1510Q230 1466 290 1466H352V1512H228ZM492 1510Q490 1466 430 1466H368V1512H492Z" fill="#f1ede4" ${G}/>`:''}
<path d="M196 ${penuh?1120:1100}V660Q196 540 300 520H420Q524 540 524 660V${penuh?1120:1100}Z" fill="${bj}" ${G}/>${penuh?`<path d="M202 1080H518V1116H202Z" fill="${bj2}"/>`:''}
<path d="M262 1000L284 860H436L458 1000${penuh?'Z':'V1100H262Z'}" fill="${bj2}" opacity=".75" ${G} stroke-width="7"/>
<path d="M306 440V540Q360 600 414 540V440Z" fill="${kulit2}" ${G}/>
<path d="M236 540Q262 486 312 490Q306 566 360 584Q414 566 408 490Q458 486 484 540Q470 634 360 640Q250 634 236 540Z" fill="${bj2}" ${G}/>
<path d="M316 640V742M404 640Q412 690 402 724" fill="none" stroke="${tali}" stroke-width="13" stroke-linecap="round"/>
<g id="${id}-kepala">
<circle cx="240" cy="312" r="34" fill="${kulit}" ${G}/><circle cx="480" cy="312" r="34" fill="${kulit}" ${G}/>
<path d="M250 180V320Q256 456 360 460Q464 456 470 320V180Z" fill="${kulit}" ${G}/>
<path d="M238 268Q212 190 250 140Q262 92 316 96Q350 66 396 88Q452 84 468 136Q510 186 482 268Q470 262 466 226Q446 244 424 226Q404 246 380 226Q358 246 336 226Q314 246 296 228Q276 246 256 226Q252 262 238 268Z" fill="${rb}" ${G}/>
<path d="M284 136Q316 114 346 126M382 122Q418 118 440 142" fill="none" stroke="${rb2}" stroke-width="13" stroke-linecap="round"/>
<path d="${A[0]}${A[1]}" fill="none" stroke="${rb}" stroke-width="15" stroke-linecap="round"/>
<g id="${id}-buka">${mata(296)}${mata(424)}</g><g id="${id}-tutup"><path d="M268 304Q296 322 324 304M396 304Q424 322 452 304" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>
<path d="M360 318Q344 344 366 350" fill="none" stroke="${kulit2}" stroke-width="9" stroke-linecap="round"/>
<path id="${id}-m0" d="M322 392Q360 416 398 392" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
<path id="${id}-m1" d="M334 388Q360 380 386 388Q382 410 360 410Q338 410 334 388Z" fill="#6b1c1c" ${G} stroke-width="8"/>
<path id="${id}-m2" d="M326 384Q360 374 394 384Q390 426 360 427Q330 426 326 384Z" fill="#6b1c1c" ${G} stroke-width="8"/>
<g id="${id}-m3"><path d="M320 380Q360 368 400 380Q398 438 360 440Q322 438 320 380Z" fill="#6b1c1c" ${G} stroke-width="8"/><path d="M340 428Q360 412 380 428Q372 436 360 436Q348 436 340 428Z" fill="#e0776d"/></g>
</g>${kiri}${kanan}</svg>`}

const IK={x:c=>`<svg viewBox="0 0 40 40"><path d="M8 8L32 32M32 8L8 32" stroke="${c??'#ff4d3d'}" stroke-width="7" stroke-linecap="round"/></svg>`,v:c=>`<svg viewBox="0 0 40 40"><path d="M5 21L16 32L36 9" fill="none" stroke="${c??'#46d18a'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
/** teks besar kapital. g: gede px */
export const besar=(id,x,y,isi,g=128,c='#fff')=>`<div id="${id}" class="besar" ${S(x,y,`font-size:${g}px;color:${c}`)}>${isi}</div>`;
export const teks=(id,x,y,isi,g=66,c='#fff')=>`<div id="${id}" class="teks" ${S(x,y,`font-size:${g}px;color:${c}`)}>${isi}</div>`;
/** pil gelap dengan ikon. ik: 'v' | 'x' | angka | '' */
export const pil=(id,x,y,isi,{ik='',l=0,g=56,k=''}={})=>`<div id="${id}" class="pil ${k}" ${S(x,y,`font-size:${g}px;${l?`width:${l}px`:''}`)}>${ik?(IK[ik]?`<i>${IK[ik](k?'#fff':undefined)}</i>`:`<i class="no">${ik}</i>`):''}<span>${isi}</span></div>`;
/** kartu terang berisi HTML atau gambar */
export const kartu=(id,x,y,l,t,isi,e='')=>`<div id="${id}" class="terang" ${S(x,y,`width:${l}px;height:${t}px;${e}`)}>${isi}</div>`;
/** gambar layar asli yang dipotong: src, lebar asli gambar, kotak potong [x,y,l,t] dalam piksel gambar */
export const foto=(src,L0,[x,y,l,t],lebar)=>{const s=lebar/l;return `<div style="position:absolute;inset:0;overflow:hidden;border-radius:inherit"><img src="${src}" style="position:absolute;width:${L0*s}px;left:${-x*s}px;top:${-y*s}px"></div>`};
export const sorot=(id,x,y,l,t)=>`<div id="${id}" class="sorot" ${S(x,y,`width:${l}px;height:${t}px`)}></div>`;
export const alamat=(id,y,...a)=>`<div id="${id}" class="alamat" ${S(0,y)}>${a.map(q=>`<span>${q}</span>`).join('<em>›</em>')}</div>`;
export const chat=(id,x,y,nama,isi)=>`<div id="${id}" class="chat" ${S(x,y)}><small>${nama}</small>${isi}</div>`;
export const garis=(id,x,y,l=200,c='#f6c445')=>`<div id="${id}" class="garis" ${S(x,y,`width:${l}px;background:${c}`)}></div>`;

export function cekdulu(P,{judul,merek='cek dulu',langkah=4,awalan='p1'}={}){
  const k=kit(P,{judul,warna:W0}), {t,beat,akhir,js,TOTAL}=k; const tugas=[]; const f3=x=>+x.toFixed(3);
  const sorotNyala=(b,id,at)=>{b.pop(id,at,{sfx:'tik'});js.push(`tl.to("${id}",{boxShadow:'0 0 0 10px rgba(246,196,69,.28),0 0 60px rgba(246,196,69,.55)',duration:.35,yoyo:true,repeat:1},${f3(at+.25)});`)};
  const maju=(id,a,b,s=1.035)=>js.push(`tl.fromTo("#${id}-isi",{scale:1},{scale:${s},transformOrigin:'50% 40%',duration:${f3(b-a)},ease:'none',immediateRender:false},${f3(a)});`);
  // presenter: muncul dari bawah, tangan bergerak pelan
  const orang=(id,x,y,l,o={})=>`<div id="${id}-w" class="orang ${o.penuh?'utuh':''}" ${S(x,y,`width:${l}px`)}>${bocah(id,o)}</div>`;
  const gerakOrang=(id,a,b,muncul=1)=>{if(muncul)js.push(`tl.fromTo("#${id}-w",{y:220,autoAlpha:0},{y:0,autoAlpha:1,duration:.34,ease:'back.out(1.5)',immediateRender:false},${f3(a)});`);
    for(const n of[1,2]){const m=Math.max(1,Math.round((b-a)/.62));js.push(`tl.fromTo("#${id}-t${n}",{rotation:${n==1?-5:4},y:0},{rotation:${n==1?5:-4},y:${n==1?-9:5},svgOrigin:'${n==1?'98 600':'560 640'}',duration:${f3((b-a)/m)},repeat:${m-1},yoyo:true,ease:'sine.inOut',immediateRender:false},${f3(a)});`)}};
  /** adegan biasa. opsi: {framing, isi, tokoh:'id', muncul} */
  const adegan=(id,a,b,o,fn)=>beat(id,a,b,{latar:'gelap',transisi:o.sapu?'sapu':null,...o},q=>{maju(id,a,b,o.zoom);if(o.tokoh)gerakOrang(o.tokoh,a,b,o.muncul??1);if(!o.sapu)k.bunyi('wus',a,.55);fn?.({...q,sorot:(i,at)=>sorotNyala(q,i,at)})});
  /** shot hook di atas video 3D. label = tulisan kecil di bingkai kamera */
  const hook=(id,a,b,{label='',isi=''},fn)=>beat(id,a,b,{framing:'penuh',latar:'bening',transisi:null,isi:`<div class="bayang"></div><div class="bidik"><b></b><b></b><b></b><b></b><small>${label}</small></div>${isi}`},fn);
  /** kartu langkah: nomor, dua baris judul, presenter */
  const kartuLangkah=(id,n,a,b,[p1,p2],[at1,at2],{pose='tunjuk',alis='biasa',benda='',g=132,plus}={})=>{tugas.push(a);adegan(id,a,b,{framing:'judul',sapu:1,tokoh:id+'o',isi:`<div id="${id}-n" class="ke" ${S(64,300)}><b>0${n}</b> / 0${langkah}</div>${besar(id+'-a',60,380,p1,g)}${besar(id+'-b',60,380+g*.98,p2,g,W0.emas)}${garis(id+'-g',66,380+g*2.12)}${plus?pil(id+'-p',60,420+g*2.12,plus[0],{g:52}):''}${orang(id+'o',430,700,640,{pose,alis,benda})}`},q=>{
    q.pop(`#${id}-n`,a+.05,{sfx:'dung'}); q.slam(`#${id}-a`,at1); q.slam(`#${id}-b`,at2,{sfx:'dum'});if(plus)q.pop(`#${id}-p`,plus[1],{sfx:'tik'}); js.push(`tl.fromTo("#${id}-g",{scaleX:0},{scaleX:1,transformOrigin:'0 50%',duration:.4,ease:'power3.out'},${f3(at2+.1)});`)})};
  /** daftar penutup yang bisa di-screenshot. items: [[teks, detik]] */
  const rekap=(id,a,b,judulR,items,catatan='simpan biar nggak lupa')=>adegan(id,a,b,{framing:'daftar',zoom:1.015,isi:`${teks(id+'-j',64,300,judulR,74)}${items.map(([s],i)=>pil(`${id}-${i}`,60,430+i*172,s,{ik:String(i+1),l:960,g:62})+`<div id="${id}-v${i}" class="abs" ${S(918,474+i*172,'width:62px')}>${IK.v()}</div>`).join('')}${teks(id+'-c',64,1150,catatan,48,'#f6c445')}`},q=>{
    q.masuk(`#${id}-j`,a+.02,{x:-50,y:0}); items.forEach(([,at],i)=>{q.masuk(`#${id}-${i}`,a+.08+i*.07,{y:40,utama:i?0:1}); q.pop(`#${id}-v${i}`,at,{sfx:'pasang',vol:.5}); q.ke(`#${id}-${i}`,at,{borderColor:'#46d18a',duration:.2},{diam:1})}); q.masuk(`#${id}-c`,items.at(-1)[1]+.35,{y:30,sfx:'tik'})});
  const selesai=({css='',musik,hookSampai}={})=>{const HK=hookSampai??t(awalan)-.08; const seg=[...tugas,...[]];
    js.push(`tl.set('#bar',{autoAlpha:0},0);tl.to('#bar',{autoAlpha:1,duration:.3},${f3(HK)});`,...seg.map((a,i)=>`tl.fromTo('#bar i:nth-child(${i+1}) b',{scaleX:0},{scaleX:1,duration:${f3((seg[i+1]??t('z1'))-a)},ease:'none'},${f3(a)});`),
      ...Array.from({length:Math.ceil(HK/.5)},(_,i)=>`tl.set('#rek i',{opacity:${i%2?.15:1}},${f3(i*.5)});`),`tl.set('#rek',{autoAlpha:0},${f3(HK)});`);
    k.tulis({css:fs.readFileSync(path.join(import.meta.dirname,'../template-cekdulu/gaya.css'),'utf8')+css,musik:musik??[['tegang',0,HK],['jalan',HK,TOTAL]],
      lapis:`<video id="hook" class="clip" src="assets/hook.mp4" data-start="0" data-duration="${(Math.round((HK+.1)*30)/30).toFixed(4)}" data-track-index="0" muted playsinline></video><div id="merek">${merek}<u></u></div><div id="rek"><i></i>REC</div><div id="bar">${tugas.map(()=>'<i><b></b></i>').join('')}</div>`})};
  return {...k,hook,adegan,langkah:kartuLangkah,rekap,orang,gerakOrang,selesai,maju};
}
