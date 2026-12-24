#!/usr/bin/env node
// Render adegan Three.js jadi klip. Halaman harus punya: window.siap (Promise) dan window.gambar(t) (murni fungsi t).
// node hook3d.mjs <proyek> <halaman.html> <keluar.mp4> <detik> [--cek 0.5,2,4] [--dari 0]
import {createRequire} from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import {execFileSync} from 'child_process';
const H=process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata');
const req=createRequire(path.join(H,'x.js')); let chromium; try{({chromium}=req('playwright'))}catch{({chromium}=createRequire(import.meta.url)('playwright'))}
const [P0,hal,out,dur]=process.argv.slice(2); const P=path.resolve(P0); const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const FPS=30, tipe={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.json':'application/json','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]); const [akar,sisa]=u.startsWith('/nm/')?[path.join(H,'node_modules'),u.slice(4)]:u.startsWith('/alat/')?[import.meta.dirname,u.slice(6)]:[P,u]; const f=path.join(akar,sisa);
  if(!f.startsWith(akar)||!fs.existsSync(f)){r.writeHead(404);return r.end()} r.writeHead(200,{'content-type':tipe[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r)); const url=`http://127.0.0.1:${srv.address().port}/${hal}`;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const cek=arg('--cek'); const skala=cek?.5:+(arg('--skala')??1); const ts=cek?cek.split(',').map(Number):Array.from({length:Math.round(+dur*FPS)},(_,i)=>i/FPS);
if(dur=='penuh'&&!cek){const n=Math.ceil((.3+JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))).durasi)*FPS); ts.length=0; for(let i=0;i<n;i++)ts.push(i/FPS)}
if(dur=='auto'&&!cek){const K=JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))).kata; const n=Math.ceil((.3+K.find(w=>w.baris=='p1').start+.35)*FPS); ts.length=0; for(let i=0;i<n;i++)ts.push(i/FPS)}
// --ulang 31.5,33 : render ulang rentang detik itu saja, frame lain dipakai dari render sebelumnya
const ulang=arg('--ulang')?.split(',').map(Number); const total=ts.length; const daftar=ts.map((_,k)=>k).filter(k=>!ulang||(ts[k]>=ulang[0]&&ts[k]<=ulang[1]));
const dir=path.join(P,'build',cek?'cek3d':'frame3d'); if(ulang){const ada=fs.existsSync(dir)?fs.readdirSync(dir).length:0;if(ada!=total){console.error(`frame lama ${ada}, butuh ${total}: render penuh dulu`);process.exit(1)}}else fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
let i=0; const t0=Date.now();
await Promise.all(Array.from({length:Math.min(4,ts.length)},async()=>{const pg=await b.newPage({viewport:{width:1080*skala,height:1920*skala}});
  pg.on('pageerror',e=>console.error('HALAMAN',e.message)); pg.on('console',m=>m.type()=='error'&&console.error(m.text()));
  await pg.goto(url); await pg.evaluate(()=>window.siap);
  while(i<daftar.length){const k=daftar[i++]; const d=await pg.evaluate(t=>{window.gambar(t);return document.querySelector('canvas').toDataURL('image/jpeg',.96)},ts[k]); fs.writeFileSync(path.join(dir,String(k).padStart(5,'0')+'.jpg'),Buffer.from(d.split(',')[1],'base64'))}}));
try{const pg=await b.newPage();await pg.goto(url);await pg.evaluate(()=>window.siap);const L=await pg.evaluate(()=>window.shotList);if(L)fs.writeFileSync(path.join(P,'build/shots.json'),JSON.stringify(L))}catch{}
await b.close(); srv.close();
if(cek){const f3=path.join(P,'build/frame3d');fs.mkdirSync(f3,{recursive:true});ts.forEach((t,k)=>fs.copyFileSync(path.join(dir,String(k).padStart(5,'0')+'.jpg'),path.join(f3,String(Math.round(t*30)).padStart(5,'0')+'.jpg')))}
if(cek) execFileSync('ffmpeg',['-v','error','-y','-i',path.join(dir,'%05d.jpg'),'-vf',`scale=${ts.length>12?270:360}:-1,tile=${ts.length>12?8:6}x${Math.ceil(ts.length/(ts.length>12?8:6))}`,'-frames:v','1',path.join(P,'build/cek3d.jpg')]);
else {fs.mkdirSync(path.dirname(path.resolve(P,out)),{recursive:true}); execFileSync('ffmpeg',['-v','error','-y','-framerate',FPS,'-i',path.join(dir,'%05d.jpg'),...(skala!=1?['-vf','scale=1080:1920:flags=lanczos']:[]),'-c:v','libx264','-crf','15','-preset','fast','-g','30','-pix_fmt','yuv420p','-movflags','+faststart',path.resolve(P,out)]);}
console.log(`selesai: ${daftar.length} frame, ${((Date.now()-t0)/1000).toFixed(0)} dtk`);
