// Mesin explainer: semua waktu diambil dari kata di voice-over, bukan angka ketikan.
import fs from 'fs'; import path from 'path';
export const cat=(...a)=>a.filter(Boolean).join('');
export function kit(P,{fps=30,V0=.3,judul='Explainer',merek='',warna={}}={}){
  const meta=JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))); const W=meta.kata.map((w,i)=>({...w,i,start:w.start+V0,end:w.end+V0}));
  const by={}; W.forEach(w=>(by[w.baris]??=[]).push(w)); const bersih=s=>s.toLowerCase().replace(/[^a-z0-9%-]/g,'');
  const TOTAL=+(meta.durasi+V0).toFixed(3); const js=[],html=[],sfx=[],visual=[],beats=[],angka=[],teks=[],fr=x=>+(Math.round(x*fps)/fps).toFixed(4);
  /** t('a4','titik') = detik kata itu diucapkan. t('a4') = awal baris. Kata tidak ada = build gagal. */
  const cari=(b,k=0)=>{const a=by[b]; if(!a) throw Error(`baris "${b}" tidak ada di naskah`); const [q,no]=String(k).split(':'),w=typeof k=='string'?a.filter(x=>bersih(x.text).startsWith(q))[(no??1)-1]:a.at(k); if(!w) throw Error(`kata "${k}" tidak ada di baris "${b}". Pilih kata lain untuk adegan ini.`); return w};
  const t=(b,k)=>cari(b,k).start, akhir=(b,k=-1)=>cari(b,k).end;
  const bunyi=(jenis,at,vol=1)=>jenis&&sfx.push([jenis,+at.toFixed(3),vol]); let kini=null;
  const cat1=(id,at,utama=1)=>visual.push({id,at:+at.toFixed(3),utama,beat:kini?.id});
  const E=(id,dari,ke,at)=>js.push(`tl.fromTo("${id}",${JSON.stringify(dari)},${JSON.stringify({...ke,immediateRender:false})},${fr(at)});`);
  const sembunyi=id=>js.unshift(`tl.set("${id}",{autoAlpha:0},0);`);
  const A={
    slam:(id,at,o={})=>{sembunyi(id);E(id,{autoAlpha:0,scale:1.45,filter:'blur(16px)',rotation:o.rot??0},{autoAlpha:1,scale:1,filter:'blur(0px)',rotation:o.rot??0,duration:.26,ease:'power4.out'},at-.03);bunyi(o.sfx??'dum',at,o.vol);cat1(id,at)},
    pop:(id,at,o={})=>{sembunyi(id);E(id,{autoAlpha:0,scale:.5,rotation:(o.rot??0)-5},{autoAlpha:1,scale:1,rotation:o.rot??0,duration:.36,ease:'back.out(2)'},at-.05);bunyi(o.sfx??'pop',at,o.vol);cat1(id,at,o.utama??1)},
    masuk:(id,at,o={})=>{sembunyi(id);E(id,{autoAlpha:0,x:o.x??0,y:o.y??50},{autoAlpha:1,x:0,y:0,duration:o.d??.38,ease:'power3.out'},at-.05);bunyi(o.sfx,at,o.vol);cat1(id,at,o.utama??1)},
    ke:(id,at,prop,o={})=>{js.push(`tl.to("${id}",${JSON.stringify({duration:.35,ease:'power3.inOut',...prop})},${fr(at)});`);bunyi(o.sfx,at,o.vol);if(!o.diam)cat1(id,at,o.utama??1)},
    set:(id,at,prop,o={})=>{js.push(`tl.set("${id}",${JSON.stringify(prop)},${fr(at)});`);bunyi(o.sfx,at,o.vol)},
    gores:(id,at,d=.4,o={})=>{js.unshift(`tl.set("${id}",{strokeDasharray:1,strokeDashoffset:1,autoAlpha:0},0);`);js.push(`tl.set("${id}",{autoAlpha:1},${fr(at)});tl.to("${id}",{strokeDashoffset:0,duration:${d},ease:'power2.inOut'},${fr(at)});`);bunyi(o.sfx??'gores',at,o.vol);cat1(id,at)},
    guncang:(id,at,a=14)=>js.push(`tl.to("${id}",{keyframes:{x:[0,-${a},${a},-${a*.6},${a*.4},0]},duration:.34,ease:'none'},${fr(at)});`),
    /** angka di layar WAJIB diucapkan: angka('#n','d7','delapan','80%') */
    angka:(id,b,k,tampil,o={})=>{angka.push({id,tampil,b,k});A.slam(id,t(b,k),o)}
  };
  /** Satu adegan. mulai/selesai dari t()/akhir(). framing: 'objek' | 'judul' | 'tokoh-kanan' | 'tokoh-kiri' | 'layar' | 'penuh' */
  const beat=(id,mulai,selesai,{framing,latar='kertas',isi='',tokoh=null,transisi='naik'},fn)=>{
    kini={id,mulai:fr(mulai),selesai:fr(selesai),framing,tokoh:!!tokoh}; beats.push(kini); const n=beats.length; const S=`#${id}`;
    html.push(`<section id="${id}" class="clip adegan l-${latar}" data-start="${kini.mulai}" data-duration="${+(Math.min(TOTAL,kini.selesai+(framing=='penuh'?0:.3))-kini.mulai).toFixed(4)}" data-track-index="${2+n%2}"><div class="isi" id="${id}-isi">${isi}</div></section>`);
    // adegan lama ditahan .3 dtk di bawahnya, jadi adegan baru menutupinya tanpa celah kosong
    if(transisi=='naik') js.push(`tl.fromTo("${S}",{y:1440},{y:0,duration:.3,ease:'power4.out',immediateRender:false},${kini.mulai});`);
    if(transisi=='sapu') js.push(`tl.fromTo("${S}",{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.28,ease:'power4.out',immediateRender:false},${kini.mulai});`);
    if(transisi) bunyi('wus',mulai,transisi=='sapu'?1:.6); cat1(S,mulai,0); fn?.({...A,id:S,mulai:kini.mulai,selesai:kini.selesai}); if(tokoh) (String(tokoh).startsWith('foto-')?goyang:hidup)(tokoh,kini.mulai,kini.selesai); kini=null};
  // mulut tokoh ikut volume suara; kedip + goyang kepala
  const wav=fs.readFileSync(path.join(P,'build/vo.wav')); const dp=wav.indexOf('data')+8, sr=wav.readUInt32LE(24);
  const vol=x=>{const a=Math.floor((x-V0)*sr),n=Math.floor(sr*.05);let s=0,c=0;for(let i=a;i<a+n;i+=8){const o=dp+i*2;if(i>=0&&o+2<wav.length){const v=wav.readInt16LE(o)/32768;s+=v*v;c++}}return c?Math.sqrt(s/c):0};
  const hidup=(id,a,b)=>{let m=-1;for(let x=a;x<b;x+=1/12){const v=vol(x),k=v<.018?0:v<.06?1:v<.12?2:3;if(k!=m){for(let i=0;i<4;i++)if(i==k||i==m||m<0)js.push(`tl.set("#${id}-m${i}",{autoAlpha:${+(i==k)}},${fr(x)});`);m=k}}
    for(let x=a+.9;x<b-.2;x+=2.4)js.push(`tl.set("#${id}-buka",{autoAlpha:0},${fr(x)});tl.set("#${id}-tutup",{autoAlpha:1},${fr(x)});tl.set("#${id}-buka",{autoAlpha:1},${fr(x+.13)});tl.set("#${id}-tutup",{autoAlpha:0},${fr(x+.13)});`);
    js.unshift(`tl.set("#${id}-tutup",{autoAlpha:0},0);`); const n=Math.max(1,Math.round((b-a)/1.1)); js.push(`tl.fromTo("#${id}-kepala",{rotation:-2.2,y:0},{rotation:2.2,y:5,transformOrigin:'50% 90%',duration:${((b-a)/n).toFixed(3)},repeat:${n-1},yoyo:true,ease:'sine.inOut',immediateRender:false},${fr(a)});`)};
  // foto orang asli: cuma goyang pelan, wajah tidak dianimasikan
  const goyang=(id,a,b)=>{const n=Math.max(1,Math.round((b-a)/1.3)); js.push(`tl.fromTo("#${id}",{y:260,rotation:3},{y:0,rotation:-.9,transformOrigin:'50% 100%',duration:.42,ease:'back.out(1.5)',immediateRender:false},${fr(a+.04)});tl.to("#${id}",{rotation:.9,scale:1.012,duration:${((b-a-.46)/n).toFixed(3)},repeat:${n-1},yoyo:true,ease:'sine.inOut'},${fr(a+.46)});`)};
  // caption: 2-4 kata, pecah di tanda baca, kata aktif berwarna
  const caption=()=>{const G=[];let f=[];const len=a=>a.map(x=>x.text).join(' ').length;
    // bagi rata per frasa supaya tidak ada satu kata yang tertinggal sendirian
    const bagi=()=>{if(!f.length)return;const n=Math.min(f.length,Math.max(1,Math.ceil(len(f)/22),Math.ceil(f.length/4)));let best=null;
      const coba=(i,sisa,acc)=>{if(sisa==1){const c=[...acc,f.slice(i)],skor=Math.max(...c.map(len));if(!best||skor<best[0])best=[skor,c];return}for(let j=i+1;j<=f.length-sisa+1;j++)coba(j,sisa-1,[...acc,f.slice(i,j)])};coba(0,n,[]);G.push(...best[1]);f=[]};
    W.forEach((w,i)=>{if(f.length&&f[0].baris!=w.baris)bagi();f.push(w);const nx=W[i+1];if(/[.,?:!]$/.test(w.text)&&!(f.length<2&&nx?.baris==w.baris))bagi()});bagi();
    return G.map((g,i)=>{const a=g[0].start-.04,b=Math.min(G[i+1]?G[i+1][0].start-.04:TOTAL,g.at(-1).end+.6);g.forEach(w=>js.push(`tl.set("#k${w.i}",{color:'var(--aktif)'},${fr(w.start)});`));
      return `<div id="cap-${i}" class="clip cap" style="--n:${len(g)}" data-start="${+Math.max(0,fr(a)-.015).toFixed(4)}" data-duration="${+(fr(b)-Math.max(.015,fr(a))).toFixed(4)}" data-track-index="8"><span>${g.map(w=>`<b id="k${w.i}">${w.text}</b>`).join(' ')}</span></div>`}).join('\n')};
  const tulis=({css='',lapis='',jsTambahan='',musik=[]})=>{const cap=caption(); const v=Object.entries(warna).map(([k,v])=>`--${k}:${v}`).join(';');
    const doc=`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${judul}</title><style>:root{${v}}${css}</style><script src="assets/gsap.min.js"></script></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${lapis}\n${html.join('\n')}\n${cap}
<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="20" data-volume="1"></audio></div>
<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});\n${js.join('\n')}\n${jsTambahan}\ntl.set({}, {}, ${TOTAL});window.__timelines["main"]=tl;</script></body></html>`;
    fs.writeFileSync(path.join(P,'index.html'),doc); fs.writeFileSync(path.join(P,'build/rencana.json'),JSON.stringify({total:TOTAL,V0,beats,visual:visual.sort((a,b)=>a.at-b.at),angka,sfx:sfx.sort((a,b)=>a[1]-b[1]),musik},null,1)); console.log(`index.html: ${TOTAL} dtk, ${beats.length} adegan, ${visual.length} visual, ${sfx.length} SFX`)};
  return {t,akhir,beat,bunyi,tulis,TOTAL,W,js,A};
}
