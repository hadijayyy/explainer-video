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
  const foto=(a,b,{dari=1,ke=1.05,turun=false}={})=>{const id=`foto${n++}`; lapis.push(`<div id="${id}" class="fotobg${turun?' turun':''}" style="z-index:2"><div class="lampu"></div><div class="lampu dua"></div><img id="${id}-g" src="assets/presenter.png"><div class="bayang"></div></div>`);
    // foto > 3 dtk: zoom loncat sekali di awal kata yang paling dekat ke tengah
    const m=(a+b)/2,c=b-a>3?kataMulai.filter(x=>x>a+1&&x<b-.9).sort((p,q)=>Math.abs(p-m)-Math.abs(q-m))[0]:null; const zoom=(x,y,p,q)=>js.push(`tl.fromTo("#${id}-g",{scale:${x}},{scale:${y},transformOrigin:'50% 30%',duration:${(q-p).toFixed(3)},ease:'none',immediateRender:false},${fr(p)});`);
    js.unshift(`tl.set("#${id}",{autoAlpha:0},0);`); js.push(`tl.set("#${id}",{autoAlpha:1},${+((Math.floor(a*30+1e-6)-.3)/30).toFixed(4)});`); if(c){zoom(dari,dari+.03,a,fr(c)-.02);zoom(1.09,1.12,c,b);catat(id+'-dekat',c)}else zoom(dari,ke,a,b);
    if(b<TOTAL-.05)js.push(`tl.set("#${id}",{autoAlpha:0},${+((Math.ceil(b*30-1e-6)-.3)/30).toFixed(4)});`); bunyi('wus',a,.7); catat(id,a)};
  /** hook: taruhan ceritanya sudah terbaca dari frame 0 (sekalian jadi sampul). atas = kalimat 1, bawah = kalimat 2 berwarna */
  const hook=(atas,bawah,b,{c='#ff5a45',y=214}={})=>{const id='teks-hook',pas=(x,m)=>Math.min(m,Math.floor(890/(x.length*.6))); lapis.push(`<div id="${id}" class="lp" style="visibility:visible;z-index:6;top:${y}px"><span class="besar" style="font-size:${pas(atas,132)}px;color:${w.krem}">${atas}</span><br><span class="besar" style="font-size:${pas(bawah,168)}px;color:${c};margin-top:6px">${bawah}</span></div>`);
    js.push(`tl.fromTo("#${id}",{scale:1.07},{scale:1,duration:.25,ease:'power3.out'},0);`,`tl.to("#${id}",{autoAlpha:0,duration:.1},${fr(b-.1)});`); bunyi('dung',.03,.9); catat(id,0)};
  /** janji di awal: bikin penonton tahu ada solusinya */
  const janji=(s,a,b,{y=1120}={})=>pil(s,a,b,{y,c:'emas',z:56,gaya:'naik',sfx:'tik'});
  /** penutup seri: foto + kartu ceklis yang bisa di-screenshot, lalu Follow. cek=['langkah pendek',..] */
  const penutup=(aksi,mulai,{cek=[]}={})=>{const f=t('z1','follow'),a=mulai?f-.05:t('z1')-.05; foto(a,TOTAL,{ke:1.07,turun:cek.length>0}); js.push(`tl.to('#merek',{autoAlpha:0,duration:.1},${fr(a)});`);
    if(cek.length){pasang(`<div class="ceklis" style="--z:${Math.min(56,Math.floor(800/(Math.max(...cek.map(c=>c.length))*.53)))}px"><h3>${aksi}</h3>${cek.map((c,i)=>`<p id="cek${i}"><i>${i+1}</i>${c}</p>`).join('')}</div>`,a+.08,TOTAL,{sfx:'dum',css:'top:150px'}); cek.forEach((c,i)=>{js.push(`tl.fromTo('#cek${i}',{autoAlpha:0,x:-40},{autoAlpha:1,x:0,duration:.2,immediateRender:false},${fr(a+.25+i*.22)});`); js.unshift(`tl.set('#cek${i}',{autoAlpha:0},0);`); bunyi('tik',a+.25+i*.22,.8); catat('cek'+i,a+.25+i*.22)})}
    else if(!mulai)pasang(`<span class="besar" style="font-size:${Math.min(112,Math.floor(920/(aksi.length*.557)))}px;color:${w.emas}">${aksi}</span>`,a+.12,f-.05,{gaya:'slam',sfx:'dum',css:'top:236px'});
    pasang(`<span class="kartuakhir"><b>${handle}</b><u>Follow</u></span>`,f,TOTAL,{sfx:'dung',css:`top:${cek.length?1424:230}px`}); if(!cek.length)pasang(`<span class="tagline">Biar lo tau duluan.</span>`,t('z1','biar'),TOTAL,{gaya:'naik',sfx:'tik',css:'top:404px'})};
  const selesai=()=>{for(const [x,y]of[['polos.png','presenter.png']]){const s=path.join(process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata'),'presenter',x),d=path.join(P,'assets',y); fs.mkdirSync(path.join(P,'assets'),{recursive:true}); if(!fs.existsSync(d)&&fs.existsSync(s))fs.copyFileSync(s,d)}
    const H=process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata'); for(const [s,d]of[['node_modules/gsap/dist/gsap.min.js','gsap.min.js'],['node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2','bricolage.woff2']])if(!fs.existsSync(path.join(P,'assets',d)))fs.copyFileSync(path.join(H,s),path.join(P,'assets',d));
    k.tulis({css:fs.readFileSync(path.join(import.meta.dirname,'../template/cerita.css'),'utf8'),musik:musik??[['tegang',0,t('a1')],['jalan',t('a1'),TOTAL]],lapis:`<video id="hook" class="clip" src="assets/dunia.mp4" data-start="0" data-duration="${TOTAL}" data-track-index="0" muted playsinline></video><div id="gelap"></div>${lapis.join('\n')}<div id="merek">${handle}</div>`});
    const R=path.join(P,'build/rencana.json'),j=JSON.parse(fs.readFileSync(R)); j.jenis='cerita'; j.visual=visual.sort((a,b)=>a.at-b.at); fs.writeFileSync(R,JSON.stringify(j,null,1))};
  return {w,t,akhir,TOTAL,bunyi,pasang,pil,besar,stempel,tanda,balon,sumber,langkah,uang,foto,hook,janji,penutup,selesai,rp};
}
