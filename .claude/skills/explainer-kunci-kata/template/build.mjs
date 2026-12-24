// Edit di sini, jangan di index.html (itu hasil build). Contoh lengkap: apk-reel/build.mjs
import path from 'path'; import fs from 'fs'; import {fileURLToPath} from 'url';
const P=path.dirname(fileURLToPath(import.meta.url)); const ALAT=process.env.ALAT||path.join(P,'../.claude/skills/explainer-kunci-kata/alat');
const {kit}=await import(path.join(ALAT,'kit.mjs')); const {tokoh}=await import(path.join(ALAT,'tokoh.mjs'));
const w={kertas:'#f4ead6',tinta:'#1f1a17',merah:'#b81d1d',hijau:'#1f6f61',emas:'#d9a441',aktif:'#ffc53d'};
const k=kit(P,{judul:'Judul video',warna:w}); const {t,beat}=k;
const S=(x,y,e='')=>`style="left:${x}px;top:${y}px;${e}"`;

beat('h1',0,t('h2')-.08,{framing:'penuh-teks',latar:'merah',isi:`<div id="h1-a" class="judul" ${S(70,300)}>Password</div><div id="h1-b" ${S(60,470,'font-size:250px')}>bocor</div>`},b=>{
  b.masuk('#h1-a',t('h1','password'),{x:-60}); b.slam('#h1-b',t('h1','bocor'),{sfx:'dung'}); b.guncang('#h1-b',t('h1','bocor')+.2)});
beat('h2',t('h2')-.08,t('a1')-.1,{framing:'objek',isi:`<div id="h2-a" class="judul" ${S(80,190)}>Nggak bakal<br>dikasih tahu</div><div id="h2-b" class="nomor merah" ${S(330,640)}>?</div>`},b=>{b.masuk('#h2-a',t('h2','nggak'),{x:-60}); b.slam('#h2-b',t('h2','tahu'))});
beat('s1',t('a1')-.1,t('z1')-.08,{framing:'judul',latar:'hijau',transisi:'sapu',isi:`<div id="s1-n" class="nomor" ${S(60,250)}>1</div><div id="s1-a" class="judul" ${S(70,920)}>Nyalain OTP</div>`},b=>{b.angka('#s1-n','a1','satu','1',{sfx:'dung'}); b.masuk('#s1-a',t('a2'),{x:-60,sfx:'tik'})});
beat('z1',t('z1')-.08,k.TOTAL,{framing:'tokoh-kiri',tokoh:'mb2',isi:`<div id="z1-a" class="judul" ${S(80,190)}>Kirim ke<br>satu teman</div><div ${S(-20,600,'width:700px')}>${tokoh('mb2',{pose:'jempol'})}</div>`},b=>{b.masuk('#z1-a',t('z1','kirim'),{x:-60}); b.ke('#z1-a',t('z1','teman'),{color:w.merah,scale:1.04,transformOrigin:'0% 50%',duration:.2},{sfx:'pop'})});

k.tulis({css:fs.readFileSync(path.join(P,'gaya.css'),'utf8'),musik:[['jalan',0,k.TOTAL]],lapis:'<div id="pita"></div>'});
