#!/usr/bin/env node
// Render adegan Three.js. Halaman harus punya: window.siap (Promise) dan window.gambar(t) (murni fungsi t).
// node hook3d.mjs <proyek> <halaman.html> <keluar.mp4|-> <detik|auto|penuh> [--skala .75] [--cek 0.5,2,4] [--draf] [--baru]
// Frame yang sidiknya sama dengan render sebelumnya dipakai ulang; --baru = abaikan render lama. keluar "-" = tanpa klip, rakit.mjs membaca frame langsung.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import {execFileSync} from 'child_process'; import {pelayan,armada,pekerja,bagi,H} from './pelayan.mjs';
const [P0,hal,out,dur]=process.argv.slice(2); const P=path.resolve(P0); const ada=n=>process.argv.includes(n), arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const FPS=30,t0=Date.now(),cek=arg('--cek'),draf=ada('--draf'),mutu=draf?.8:.96; const skala=cek?.5:draf?.3:+(arg('--skala')??1);
let n=Math.round(+dur*FPS); if(dur=='penuh'||dur=='auto'){const K=JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))); n=Math.ceil((dur=='penuh'?.3+K.durasi:.3+K.kata.find(w=>w.baris=='p1').start+.35)*FPS)}
const ts=cek?cek.split(',').map(Number):Array.from({length:n},(_,i)=>i/FPS); const nama=k=>String(k).padStart(5,'0')+'.jpg';
const dir=path.join(P,'build',cek?'cek3d':draf?'draf3d':'frame3d'), baru=dir+'.baru', fIdx=path.join(dir,'sidik.json');
// garam: hal di luar isi adegan yang ikut menentukan piksel
const garam=crypto.createHash('sha1').update([skala,mutu,...['dasar3d.js','sidik.js'].map(f=>fs.readFileSync(path.join(import.meta.dirname,f))),fs.readFileSync(path.join(H,'node_modules/three/package.json'))].join('|')).digest('hex').slice(0,12);
const L=await pelayan(P); const A=await armada(Math.min(pekerja(),ts.length),{lebar:Math.round(540*skala)*2,tinggi:Math.round(960*skala)*2,url:`${L.url}/${hal}`,siap:()=>window.siap,gl:true});
const bisa=await A.hal[0].evaluate(()=>!!window.sidikFrame); const S=new Array(ts.length); const N=A.hal.length;
if(bisa)await Promise.all(A.hal.map(async(pg,w)=>{const k=ts.map((_,k)=>k).filter(k=>Math.floor(k*N/ts.length)==w); (await pg.evaluate(a=>a.map(t=>window.sidikFrame(t)),k.map(k=>ts[k]))).forEach((h,j)=>S[k[j]]=h)})); else ts.forEach((_,k)=>S[k]='f'+k);
let lama={}; if(!cek&&bisa&&!ada('--baru')&&fs.existsSync(fIdx)){const j=JSON.parse(fs.readFileSync(fIdx)); if(j.garam==garam)j.S.forEach((h,k)=>{const f=path.join(dir,nama(k)); if(fs.existsSync(f))lama[h]??=f})}
fs.rmSync(baru,{recursive:true,force:true}); fs.mkdirSync(baru,{recursive:true}); const pertama={}; S.forEach((h,k)=>pertama[h]??=k); const gambar=Object.entries(pertama).filter(([h])=>!lama[h]).map(([,k])=>k).sort((a,b)=>a-b);
const tSidik=Date.now()-t0;
await bagi(A.hal,gambar,async(pg,k)=>{const d=await pg.evaluate(([t,q])=>{window.gambar(t);return document.querySelector('canvas').toDataURL('image/jpeg',q)},[ts[k],mutu]); fs.writeFileSync(path.join(baru,nama(k)),Buffer.from(d.split(',')[1],'base64'))});
S.forEach((h,k)=>{const f=path.join(baru,nama(k)); if(!fs.existsSync(f))fs.linkSync(lama[h]??path.join(baru,nama(pertama[h])),f)});
const mepet=[...new Set((await Promise.all(A.hal.map(p=>p.evaluate(()=>[...(window.mepet??[])])))).flat())].sort((a,b)=>a-b); if(mepet.length)console.log(`! kamera terdorong mepet ke benda di ${mepet.length} frame, detik ${mepet[0]}-${mepet.at(-1)}: cek gambarnya, ubah cam/lihat shot itu`);
const shot=await A.hal[0].evaluate(()=>window.shotList); if(shot)fs.writeFileSync(path.join(P,'build/shots.json'),JSON.stringify(shot)); await A.tutup(); L.tutup();
fs.writeFileSync(path.join(baru,'sidik.json'),JSON.stringify({garam,S})); fs.rmSync(dir,{recursive:true,force:true}); fs.renameSync(baru,dir);
if(cek){const k=ts.length>12?8:6; execFileSync('ffmpeg',['-v','error','-y','-i',path.join(dir,'%05d.jpg'),'-vf',`scale=${ts.length>12?270:360}:-1,tile=${k}x${Math.ceil(ts.length/k)}`,'-frames:v','1',path.join(P,'build/cek3d.jpg')]);
  // intip.mjs memakai frame3d; isi dengan frame cek hanya kalau belum ada render penuh
  const f3=path.join(P,'build/frame3d'); if(!fs.existsSync(path.join(f3,'sidik.json'))){fs.mkdirSync(f3,{recursive:true}); ts.forEach((t,k)=>{const f=path.join(f3,nama(Math.round(t*30))); fs.rmSync(f,{force:true}); fs.copyFileSync(path.join(dir,nama(k)),f)})}}
else if(out!='-'){fs.mkdirSync(path.dirname(path.resolve(P,out)),{recursive:true}); execFileSync('ffmpeg',['-v','error','-y','-framerate',FPS,'-i',path.join(dir,'%05d.jpg'),...(skala!=1?['-vf','scale=1080:1920:flags=lanczos']:[]),'-c:v','libx264','-crf','15','-preset','fast','-g','30','-pix_fmt','yuv420p','-movflags','+faststart',path.resolve(P,out)])}
console.log(`3d: ${ts.length} frame, ${gambar.length} digambar, ${ts.length-gambar.length} dipakai ulang, ${((Date.now()-t0)/1000).toFixed(0)} dtk (sidik ${(tSidik/1000).toFixed(0)})`);
