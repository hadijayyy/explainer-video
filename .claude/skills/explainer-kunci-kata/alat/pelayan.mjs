// Dipakai hook3d.mjs dan rakit.mjs: server berkas lokal + beberapa browser terpisah.
// Browser terpisah, bukan beberapa tab: tab dalam satu browser berebut satu proses gambar (221 vs 81 ms per frame di 4 inti).
import {createRequire} from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os';
export const H=process.env.KUNCI_KATA_HOME||path.join(process.env.HOME,'.cache/kunci-kata');
const req=createRequire(path.join(H,'x.js')); let chromium; try{({chromium}=req('playwright'))}catch{({chromium}=createRequire(import.meta.url)('playwright'))}
const tipe={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.json':'application/json','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg'};
export async function pelayan(P){const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]); const [akar,sisa]=u.startsWith('/nm/')?[path.join(H,'node_modules'),u.slice(4)]:u.startsWith('/alat/')?[import.meta.dirname,u.slice(6)]:[P,u]; const f=path.join(akar,sisa);
    if(!f.startsWith(akar)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()} r.writeHead(200,{'content-type':tipe[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
  await new Promise(r=>srv.on('listening',r)); return {url:`http://127.0.0.1:${srv.address().port}`,tutup:()=>srv.close()}}
/** n browser, masing-masing satu halaman yang sudah siap() */
export async function armada(n,{lebar,tinggi,skala=1,url,siap,gl=false}){const bs=[]; const args=gl?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']:[];
  const hal=await Promise.all(Array.from({length:n},async()=>{const b=await chromium.launch({args}); bs.push(b); const pg=await b.newPage({viewport:{width:lebar,height:tinggi},deviceScaleFactor:skala});
    pg.on('pageerror',e=>console.error('HALAMAN',e.message)); pg.on('console',m=>m.type()=='error'&&console.error(m.text())); await pg.goto(url); await pg.evaluate(siap); return pg}));
  return {hal,tutup:()=>Promise.all(bs.map(b=>b.close()))}}
export const pekerja=()=>+(process.env.BROWSER||Math.min(4,os.cpus().length));
/** bagi daftar ke semua halaman; yang selesai duluan ambil lagi */
export const bagi=async(hal,daftar,f)=>{let i=0; await Promise.all(hal.map(async(pg,n)=>{while(i<daftar.length){const x=daftar[i++]; await f(pg,x,n)}}))};
