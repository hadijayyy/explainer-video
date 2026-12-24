// Edit teks di sini, adegan 3D di 3d/adegan.js, kalimat di naskah.json. index.html itu hasil build.
import path from 'path'; import {fileURLToPath} from 'url'; const P=path.dirname(fileURLToPath(import.meta.url));
const {cerita}=await import(path.join(process.env.ALAT||path.join(P,'../../.claude/skills/explainer-kunci-kata/alat'),'cerita.mjs'));
const {t,akhir,pil,besar,stempel,balon,sumber,uang,foto,langkah,penutup,selesai,bunyi,hook,janji}=cerita(P,{judul:'Motor bekas 8 juta yang jadi 12 juta',handle:'@ryanhadiii'});
hook('MOTOR Rp8 JUTA','JADI Rp12 JUTA',t('h2')-.06); janji('3 cek biar nggak kejadian, di akhir',t('h3')+.1,t('a1')-.06);
besar('BELI MOTOR!',t('h1','beli')-.15,t('h2')-.05,{z:136,y:250,c:'#ffc531'}); pil('Murah.',t('h2','murah'),t('h3')-.05,{c:'emas',y:240,z:84});
balon('Tinggal pakai, Bang. Siap touring!',t('h3')+.05,t('a1')-.06,{x:70,y:300,W:620,ekor:'kiri'});
uang(8e6,t('a1'),t('s1')-.06,[[t('a2','habis'),4e5,'+Rp400 rb'],[t('b2','habis'),3e5,'+Rp300 rb'],[t('c2','habis'),2e5,'+Rp200 rb'],[t('d2','habis'),5e5,'+Rp500 rb'],[t('e2','habis'),9e5,'+Rp900 rb'],[t('f1','habis'),17e5,'+Rp1,7 jt']],{label:'TOTAL KELUAR'});
const bagian=(w1,b1,b2,sel,nama)=>{pil(w1,t(b1),t(b2)-.06,{c:'emas',y:1130,z:60}); if(nama)pil(nama,t(b2,'ganti')+.05,sel,{c:'merah',y:1130,z:60})};
bagian('MINGGU KE-1','a1','a2',t('b1')-.06,'VANBELT + ROLLER'); bagian('MINGGU KE-2','b1','b2',t('c1')-.06,'AKI'); bagian('MINGGU KE-3','c1','c2',t('d1')-.06,'KOMSTIR'); bagian('BULAN KE-2','d1','d2',t('e1')-.06,'DUA BAN');
pil('BULAN KE-3',t('e1'),t('e1','ternyata')-.05,{c:'emas',y:400,z:56}); stempel('MATI 2 TAHUN',t('e1','mati'),t('e2')-.06,{y:1010,z:104});
pil('BULAN KE-4',t('f1'),t('f1','turun')-.06,{c:'emas',y:1130,z:60}); pil('TURUN MESIN',t('f1','turun')+.1,t('g1')-.06,{c:'merah',y:1130,z:60});
besar('<s style="text-decoration-color:#e5402f;text-decoration-thickness:14px">Rp8 juta</s>',t('g1','motor'),t('s1')-.06,{y:470,z:104}); besar('Rp12 juta',t('g1','dua'),t('s1')-.06,{y:590,z:168,c:'#ff5a45'});
sumber('Cerita dan harga ilustrasi',t('g1'),t('s1')-.06);
foto(t('s1')-.06,t('s2')-.06); besar('SEBELUM BAYAR',t('s1','sebelum'),t('s2')-.06,{y:240,z:124,c:'#ffc531'}); pil('3 hal ini dulu',t('s1','tiga'),t('s2')-.06,{c:'krem',y:380,z:64});
langkah(1,'Nyalain mesin dingin',t('s2'),t('s3')-.06,{y:240}); langkah(2,'Cek pajaknya',t('s3'),t('s4')-.06,{y:240}); langkah(3,'Bengkel pilihan lo',t('s4'),t('z1')-.06,{y:240});
pil('Mesin panas bisa nutupin penyakit',t('s2','mesinnya')+.1,t('s3')-.06,{y:400,z:48}); pil('bukan pilihan penjual',t('s4','bukan'),t('z1')-.06,{c:'merah',y:400,z:58});
penutup('SEBELUM BELI MOTOR BEKAS',0,{cek:['Nyalain pas mesin dingin','Cek pajak sebelum transfer','Bengkel pilihan lo sendiri']}); selesai();
