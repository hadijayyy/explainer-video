// Lapisan teks untuk seri cerita 3D: penghitung uang, pil, langkah, balon chat, foto presenter, penutup, caption.
// Gambar 3D penuh ada di assets/dunia.mp4 (dari 3d/adegan.js). Semua waktu diambil dari kata yang diucapkan.
import fs from 'fs'; import path from 'path'; import {kit} from './kit.mjs';
export function cerita(P,{judul,handle='',musik}){
  const w={tinta:'#14110f',krem:'#fff8ea',merah:'#e5402f',hijau:'#22a861',emas:'#ffc531',aktif:'#ffc531'};
  const k=kit(P,{judul,warna:w}); const {t,akhir,A,TOTAL,bunyi,js}=k; const lapis=[]; let n=0; const kataMulai=JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))).kata.map(x=>x.start+.3); const visual=[],fr=x=>+(Math.round(x*30)/30).toFixed(4);
  const catat=(id,at)=>visual.push({id,at:+at.toFixed(3)});
  const pasang=(html,a,b,{gaya='pop',sfx='pop',vol=1,rot=0,id=`e${n++}`,z=3,css=''}={})=>{lapis.push(`<div id="${id}" class="lp" style="z-index:${z};${css}">${html}</div>`); const s=`#${id}`,sel=`"${s}"`;
    js.unshift(`tl.set(${sel},{autoAlpha:0},0);`);
    const M={pop:[{autoAlpha:0,scale:.6,rotation:rot-4},{autoAlpha:1,scale:1,rotation:rot,duration:.3,ease:'back.out(2)'}],slam:[{autoAlpha:0,scale:1.5,rotation:rot},{autoAlpha:1,scale:1,rotation:rot,duration:.22,ease:'power4.out'}],naik:[{autoAlpha:0,y:46},{autoAlpha:1,y:0,duration:.3,ease:'power3.out'}],muncul:[{autoAlpha:0},{autoAlpha:1,duration:.12}]}[gaya];
    js.push(`tl.fromTo(${sel},${JSON.stringify(M[0])},${JSON.stringify({...M[1],immediateRender:false})},${fr(a-.04)});`); if(b<TOTAL-.05)js.push(`tl.to(${sel},{autoAlpha:0,duration:.1},${fr(b-.1)});`); bunyi(sfx,a,vol); catat(id,a); return id};
  const warnaPil={gelap:['#14110fe8',w.krem],merah:[w.merah,'#fff'],hijau:[w.hijau,'#fff'],emas:[w.emas,w.tinta],krem:[w.krem,w.tinta]};
  /** pil teks di tengah. y = jarak dari atas */
  const pil=(s,a,b,{y=330,c='gelap',z=54,...o}={})=>pasang(`<span class="pil" style="background:${warnaPil[c][0]};color:${warnaPil[c][1]};font-size:${z}px">${s}</span>`,a,b,{css:`top:${y}px`,...o});
  /** teks besar bergaris tepi */
  const besar=(s,a,b,{y=330,z=150,c=w.krem,...o}={})=>pasang(`<span class="besar" style="font-size:${z}px;color:${c}">${s}</span>`,a,b,{gaya:'slam',sfx:'dum',css:`top:${y}px`,...o});
  const stempel=(s,a,b,{y=420,c=w.merah,z=120,rot=-7,...o}={})=>pasang(`<span class="stempel" style="font-size:${z}px;color:${c};border-color:${c}">${s}</span>`,a,b,{gaya:'slam',sfx:'dung',rot,css:`top:${y}px`,...o});
  const tanda=(j,a,b,{x=540,y=700,z=230,...o}={})=>pasang(`<svg width="${z}" height="${z}" viewBox="0 0 100 100" style="margin-left:${x*2-1080}px"><circle cx="50" cy="50" r="46" fill="${j=='ok'?w.hijau:w.merah}" stroke="#fff" stroke-width="5"/><path d="${j=='ok'?'M28 52 L44 68 L74 34':'M32 32 L68 68 M68 32 L32 68'}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`,a,b,{gaya:'slam',sfx:'dum',css:`top:${y-z/2}px`,...o});
  const balon=(s,a,b,{x=70,y=330,W=640,ekor='kiri',z=56,...o}={})=>pasang(`<div class="balon ${ekor}" style="margin-left:${x}px;width:${W}px;font-size:${z}px">${s}</div>`,a,b,{css:`top:${y}px;text-align:left`,...o});
  const sumber=(s,a,b,{y=1196}={})=>pasang(`<span class="sumber">${s}</span>`,a,b,{gaya:'muncul',sfx:null,css:`top:${y}px;text-align:right;padding-right:56px`});
  /** langkah bernomor */
  const langkah=(no,s,a,b,o={})=>pasang(`<span class="langkah"><i>${no}</i>${s}</span>`,a,b,{sfx:'dung',vol:.8,css:`top:${o.y??250}px`,...o});
  const rp=v=>'Rp'+String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  /** penghitung uang. ubah=[[detik, tambahan, 'label chip']] */
  const uang=(awal,a,b,ubah,{label='',y=226}={})=>{pasang(`<span class="uang">${label?`<em>${label}</em>`:''}<b id="uang-n">${rp(awal)}</b></span>`,a,b,{id:'uang',css:`top:${y}px`,sfx:'koin',z:5}); let v=awal;
    ubah.forEach(([at,d,chip],i)=>{for(let q=1;q<=9;q++)js.push(`tl.set('#uang-n',{textContent:'${rp(v+d*q/9)}'},${fr(at+q*.055)});`); v+=d; js.push(`tl.fromTo('#uang-n',{color:'#ff6a55',scale:1.12},{color:'${w.krem}',scale:1,duration:.7,immediateRender:false},${fr(at)});`); pasang(`<span class="pil" style="background:${w.merah};color:#fff;font-size:58px">${chip}</span>`,at,at+1.25,{css:`top:${y+158}px`,rot:3,sfx:'koin',z:6})}); return v};
  /** foto presenter penuh layar: gambar diam, cuma zoom pelan */
  const foto=(a,b,{dari=1,ke=1.05}={})=>{const id=`foto${n++}`; lapis.push(`<div id="${id}" class="fotobg" style="z-index:2"><div class="lampu"></div><div class="lampu dua"></div><img id="${id}-g" src="assets/presenter.png"><div class="bayang"></div></div>`);
    // foto > 3 dtk: zoom loncat sekali di awal kata yang paling dekat ke tengah
    const m=(a+b)/2,c=b-a>3?kataMulai.filter(x=>x>a+1&&x<b-.9).sort((p,q)=>Math.abs(p-m)-Math.abs(q-m))[0]:null; const zoom=(x,y,p,q)=>js.push(`tl.fromTo("#${id}-g",{scale:${x}},{scale:${y},transformOrigin:'50% 30%',duration:${(q-p).toFixed(3)},ease:'none',immediateRender:false},${fr(p)});`);
    js.unshift(`tl.set("#${id}",{autoAlpha:0},0);`); js.push(`tl.set("#${id}",{autoAlpha:1},${fr(a)});`); if(c){zoom(dari,dari+.03,a,fr(c)-.02);zoom(1.09,1.12,c,b);catat(id+'-dekat',c)}else zoom(dari,ke,a,b);
    if(b<TOTAL-.05)js.push(`tl.set("#${id}",{autoAlpha:0},${fr(b)});`); bunyi('wus',a,.7); catat(id,a)};
  /** penutup seri: selalu sama di tiap video */
  const penutup=(aksi,mulai)=>{const f=t('z1','follow'),a=mulai?f-.05:t('z1')-.05; foto(a,TOTAL,{ke:1.07}); if(!mulai)pasang(`<span class="besar" style="font-size:${Math.min(112,Math.floor(920/(aksi.length*.557)))}px;color:${w.emas}">${aksi}</span>`,a+.12,f-.05,{gaya:'slam',sfx:'dum',css:'top:236px'});
    pasang(`<span class="kartuakhir"><b>${handle}</b><u>Follow</u></span>`,f,TOTAL,{sfx:'dung',css:'top:230px'}); pasang(`<span class="tagline">Biar lo tau duluan.</span>`,t('z1','biar'),TOTAL,{gaya:'naik',sfx:'tik',css:'top:404px'}); js.push(`tl.to('#merek',{autoAlpha:0,duration:.1},${fr(a)});`)};
  const selesai=()=>{for(const [x,y]of[['polos.png','presenter.png']]){const s=path.join(process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata'),'presenter',x),d=path.join(P,'assets',y); fs.mkdirSync(path.join(P,'assets'),{recursive:true}); if(!fs.existsSync(d)&&fs.existsSync(s))fs.copyFileSync(s,d)}
    const H=process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata'); for(const [s,d]of[['node_modules/gsap/dist/gsap.min.js','gsap.min.js'],['node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2','bricolage.woff2']])if(!fs.existsSync(path.join(P,'assets',d)))fs.copyFileSync(path.join(H,s),path.join(P,'assets',d));
    k.tulis({css:fs.readFileSync(path.join(import.meta.dirname,'../template/cerita.css'),'utf8'),musik:musik??[['tegang',0,t('a1')],['jalan',t('a1'),TOTAL]],lapis:`<video id="hook" class="clip" src="assets/dunia.mp4" data-start="0" data-duration="${TOTAL}" data-track-index="0" muted playsinline></video><div id="gelap"></div>${lapis.join('\n')}<div id="merek">${handle}</div>`});
    const R=path.join(P,'build/rencana.json'),j=JSON.parse(fs.readFileSync(R)); j.jenis='cerita'; j.visual=visual.sort((a,b)=>a.at-b.at); fs.writeFileSync(R,JSON.stringify(j,null,1))};
  return {w,t,akhir,TOTAL,bunyi,pasang,pil,besar,stempel,tanda,balon,sumber,langkah,uang,foto,penutup,selesai,rp};
}
