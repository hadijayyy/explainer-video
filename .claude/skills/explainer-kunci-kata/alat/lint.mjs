#!/usr/bin/env node
// Gagalkan build kalau ada masalah retensi. node lint.mjs <proyek>
import fs from 'fs'; import path from 'path';
const P=path.resolve(process.argv[2]); const R=JSON.parse(fs.readFileSync(path.join(P,'build/rencana.json'))),K=JSON.parse(fs.readFileSync(path.join(P,'build/kata.json'))),H=fs.readFileSync(path.join(P,'index.html'),'utf8'),src=fs.readFileSync(path.join(P,'build.mjs'),'utf8');
const salah=[],hati=[]; const f=x=>x.toFixed(2);
// Seri cerita 3D: potongan gambar + teks yang muncul dihitung bareng. Sisa cek (id, suara, aset) sama.
if(R.jenis=='cerita'){const S=JSON.parse(fs.readFileSync(path.join(P,'build/shots.json')));const q=[...S.map((a,i)=>({at:a,id:`potongan ${i+1}`})),...R.visual].sort((a,b)=>a.at-b.at).concat({at:R.total-1,id:'akhir'});let z=0;for(const v of q){if(v.at-z>3)salah.push(`${f(z)}-${f(v.at)}: ${f(v.at-z)} dtk tanpa perubahan (sebelum ${v.id})`);z=Math.max(z,v.at)}
  S.forEach((a,i)=>{const d=(S[i+1]??R.total)-a;if(d<.35)salah.push(`potongan ${i+1} di ${f(a)} cuma ${f(d)} dtk`);if(d>5.5&&i<S.length-1)hati.push(`potongan ${i+1} di ${f(a)} lama: ${f(d)} dtk`)}); console.log(`${S.length} potongan, rata-rata ${f(R.total/S.length)} dtk`)}
if(R.total>179) salah.push(`durasi ${f(R.total)} dtk lewat 2:59. Pangkas jeda atau langkah, jangan percepat suara.`);
// 1. kosong / diam: harus ada visual utama baru
const B=R.jenis=='cerita'?[]:R.beats, akhirHook=B.find(b=>b.framing!='penuh')?.mulai??0; let l=akhirHook;
if(B.length)for(const v of R.visual.filter(v=>v.utama&&v.at>akhirHook).concat({at:R.total-1.2,id:'akhir'})){if(v.at-l>1.6)salah.push(`${f(l)}-${f(v.at)}: ${f(v.at-l)} dtk tanpa visual baru (sebelum ${v.id})`);l=Math.max(l,v.at)}
// 2. layar kosong di awal adegan: visual utama pertama harus cepat masuk
for(const b of B){const v=R.visual.find(v=>v.utama&&v.beat==b.id); if(!v)salah.push(`${b.id}: tidak punya visual utama`); else if(v.at-b.mulai>.8)salah.push(`${b.id}: kosong ${f(v.at-b.mulai)} dtk di awal`)}
// 3. adegan nyambung & tidak tumpuk
B.slice(1).forEach((b,i)=>{const a=B[i];const g=b.mulai-a.selesai;if(a.framing!='penuh'&&Math.abs(g)>.05)salah.push(`${a.id} ke ${b.id}: ${g>0?'jeda':'tumpuk'} ${f(Math.abs(g))} dtk`);if(b.framing==a.framing&&b.framing!='penuh')salah.push(`${a.id} dan ${b.id} framing-nya sama (${b.framing})`)});
for(const b of B) if(b.selesai-b.mulai>7) salah.push(`${b.id}: ${f(b.selesai-b.mulai)} dtk, kelamaan. Pecah.`);
// 4. tokoh jangan muncul di 2 detik pertama
if(B.some(b=>b.tokoh&&b.mulai<2)) salah.push('tokoh muncul di 2 detik pertama. Hook itu milik masalah penonton.');
// 5. id yang dianimasikan harus ada; id tidak boleh dobel
const ids=[...H.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]),set=new Set(ids); if(ids.length!=set.size)salah.push('id dobel: '+[...new Set(ids.filter((x,i)=>ids.indexOf(x)!=i))].join(', '));
for(const id of new Set([...H.matchAll(/tl\.\w+\(["']#([\w-]+)["']/g)].map(m=>m[1]))) if(!set.has(id)) salah.push(`#${id} dianimasikan tapi elemennya tidak ada`);
// 6. angka besar di layar harus lewat b.angka() (jadi pasti diucapkan)
const pakai=new Set(R.angka.map(a=>a.id)); const S='nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split(' ');
for(const a of R.angka){const n=parseInt(a.tampil),bar=K.kata.filter(w=>w.baris==a.b).map(w=>w.text.toLowerCase().replace(/[^a-z0-9]/g,'')).join(' ');const kata=n<12?S[n]:n<20?S[n-10]+' belas':n<100?S[Math.floor(n/10)]+' puluh':String(n);if(!bar.includes(kata))salah.push(`${a.id} menampilkan ${a.tampil} tapi "${kata}" tidak diucapkan di ${a.b}`)}
// 7. jeda suara
K.kata.slice(1).forEach((w,i)=>{const g=w.start-K.kata[i].end;if(g>.75)salah.push(`suara diam ${f(g)} dtk sebelum "${w.text}"`)});
// 8. render harus deterministik + aset lokal
for(const x of ['Math.random','Date.now','setTimeout','requestAnimationFrame','repeat:-1']) if(H.includes(x)||src.includes(x)) salah.push(`${x} bikin hasil render tidak konsisten`);
for(const m of H.matchAll(/(?:src|href)="([^"#]+)"/g)) if(/^https?:/.test(m[1])) salah.push(`aset online: ${m[1]}`); else if(!fs.existsSync(path.join(P,m[1]))&&!(m[1]=='assets/dunia.mp4'&&(process.env.DRAF||fs.existsSync(path.join(P,'build/frame3d/sidik.json'))))) salah.push(`aset hilang: ${m[1]}`);
// 9. caption lama tidak boleh ikut tampil di frame pertama caption baru
{const C=[...H.matchAll(/id="(cap-\d+)"[^>]*data-start="([\d.]+)" data-duration="([\d.]+)"/g)].map(m=>[m[1],+m[2],+m[2]+ +m[3]]);const d=C.slice(1).filter((c,i)=>{const jauh=x=>{const q=x*30%1;return q>.2&&q<.8};return !jauh(c[1])||C[i][2]>c[1]+.001});if(d.length)salah.push(`${d.length} caption bisa numpuk/kosong satu frame, pertama di ${f(d[0][1])}`)}
salah.forEach(x=>console.log('✗',x)); hati.forEach(x=>console.log('!',x)); console.log(salah.length?`${salah.length} masalah`:`lint bersih: ${B.length} adegan, ${f(R.total)} dtk`); process.exit(salah.length?1:0);
