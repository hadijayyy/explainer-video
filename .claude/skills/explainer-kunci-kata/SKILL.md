---
name: explainer-kunci-kata
description: Bikin video explainer 9:16 (60-120 detik) dari kode dengan voice-over Indonesia gratis, animasi yang terkunci ke tiap kata, presenter kartun, hook 3D Three.js, dan lint retensi yang menggagalkan build. Alatnya sudah jadi dan bisa langsung dijalankan. Pakai saat user minta "bikin video explainer", "video tips", "video edukasi", "reel dari topik X", "workflow video $1", atau mau revisi video yang dibuat dengan skill ini (ganti kalimat, kepanjangan, hook lemah).
---

# Explainer kunci kata

Video = halaman HTML dengan timeline, dirender HyperFrames jadi MP4 1080x1920. Suara dibuat dulu, lalu waktu tiap kata jadi timeline. Tidak ada angka detik yang diketik. Render ulang gratis.

Contoh jadi: `apk-reel/` (presenter kartun) dan seri `hujan-reel/`, `hotel-reel/`, `kloning-reel/`, `hoaks-reel/`, `rumah-reel/` (presenter foto, pakai `alat/seri.mjs`). Baca salah satu `build.mjs` sebelum menulis adegan.
Metodenya diadaptasi dari artikel Hanif (@hanifproduktif), kodenya ditulis sendiri. Tiru metodenya, jangan script, karakter, atau warna kreator lain.

## Tanya dulu

Topik, suara, jenis hook, dan gaya visual, kalau belum disebut. Tanya sebelum memakai apa pun yang berbayar (kredit ElevenLabs, footage AI).

## Perintah

```bash
A=.claude/skills/explainer-kunci-kata/alat
$A/setup.sh                 # sekali saja, sekitar 3 GB (torch, model suara, HyperFrames)
$A/buat.sh baru  video-x    # proyek baru dari template
$A/buat.sh suara video-x    # naskah.json -> suara + waktu tiap kata
$A/buat.sh susun video-x    # build.mjs -> index.html, mix audio, lint
$A/buat.sh intip video-x 3.2,8,14   # screenshot detik tertentu TANPA render; tanpa daftar = tiap adegan
$A/buat.sh cek   video-x    # pemeriksaan bawaan HyperFrames
$A/buat.sh render video-x   # MP4 + ukuran suara + lembar kontak
$A/buat.sh sinkron video-x  # transkrip balik MP4, cek kata tepat waktu
```

Periksa dari yang paling murah: susun, intip, cek, baru render. `render` dan `hook` makan beberapa menit: jalankan sebagai tugas latar dari alat Bash, bukan dengan `nohup … &`, karena HyperFrames berhenti kalau proses induknya selesai.

## Seri dengan foto presenter (`alat/seri.mjs`)

`seri(P,{judul,warna,handle,langkah})` menyediakan ikon, `kartu`, `cap`, `daftar`, `judulL` (kartu langkah), `rekap`, `orang` (adegan foto), dan `teksHook`. Satu video baru cukup daftar adegan dan palet. `alat/dasar3d.js` menyediakan renderer, bahan, dan fungsi gerak untuk hook.
- Foto: `alat/stiker.py foto.png $KUNCI_KATA_HOME/presenter/foto.png` memotong latar dan memberi garis tepi. Wajah tidak diubah dan tidak dianimasikan, cuma goyang pelan. Jangan tempatkan orangnya di lokasi atau kejadian nyata.
- Foto, `index.html`, dan `out/` seri ini di-gitignore. Jangan commit wajah orang ke repo publik tanpa izin.
- Mau cek tata letak sebelum suara jadi? Isi `build/kata.json` dengan waktu perkiraan, lalu `intip`.

## Seri cerita 3D penuh layar (`alat/dunia.js` + `alat/cerita.mjs`)

Buat reel cerita tempo cepat: satu orang ("lo") masuk masalah, gambar ganti tiap sekitar 2 detik. Contoh jadi: `cerita-3d/motor`. Tiga pola yang terbukti jalan:
- **Cerita biaya**: niat hemat, lalu penghitung uang (`uang`) naik tiap masalah baru, total dibandingkan, tiga langkah pencegahan. Harga karangan wajib dilabeli "ilustrasi".
- **Protokol darurat**: detik kejadian, refleks yang salah, janji "di akhir", langkah bernomor (`langkah`), sumber di layar (`sumber`). Posisi tangan dan urutan harus cocok dengan panduan resmi, bukan perkiraan.
- **Bongkar modus**: kejadian dari sisi korban, kasus nyata bertanggal, pola, aturan rumah, tempat lapor.

```bash
cp -r cerita-3d/motor cerita-3d/baru      # lalu ganti naskah.json, 3d/adegan.js, build.mjs; hapus build/ dan suara/
$A/buat.sh suara cerita-3d/baru
$A/buat.sh dunia cerita-3d/baru --cek 1,5,9   # cek beberapa detik dulu
$A/buat.sh draf cerita-3d/baru                # video utuh kualitas rendah, ~1 menit: out/draf.mp4
$A/buat.sh jadi cerita-3d/baru                # 3D + susun + MP4 akhir, ~4 menit dari nol, <1 menit kalau cuma satu adegan berubah
```

- Kerjakan revisi di `draf`, baru `jadi`. Tidak perlu memilih apa yang dirender ulang: tiap frame punya sidik jari (`sidik.js`), yang sama dipakai ulang. `--baru` memaksa dari nol.
- Tiap frame harus murni fungsi `t`. `film` memulihkan panggung ke keadaan awal shot sebelum tiap frame, jadi jangan simpan keadaan sendiri di luar objek 3D. `layar(kunci,f)`: apa pun yang mengubah isi layar HP harus ikut di `kunci`.
- `! kamera terdorong mepet`: kamera menabrak dinding atau papan di antara dia dan `lihat`. Benda yang bergerak jangan dimasukkan ke `tembok`.

- `film([{a,isi,cam,ke,lihat,cahaya,jauh,f}])`: `a` diambil dari kata (`w('h1','ban')`). Potongan lebih dari 3 detik dipecah otomatis ke sudut lain; `utuh:1` mematikannya. `foto:1` = layar diisi foto presenter.
- Teks menempati y 200-480 dan 930-1230, caption di sekitar 1290. Kalau wajah tertutup, naikkan `jauh` (1.6-1.9).
- Jalan raya Indonesia: setir di kanan, bahu jalan di kiri (kiri = +x karena kendaraan menghadap +z).
- Tiga hal wajib di tiap video: `hook('MOTOR Rp8 JUTA','JADI Rp12 JUTA',sampai)` terbaca dari frame 0; `janji('3 cek ..., di akhir',a,b)` di 10 detik pertama kalau solusinya datang belakangan; `penutup('JUDUL',0,{cek:[...]})` menutup dengan ceklis yang bisa di-screenshot.
- Framing dasar per video: `film([...],{geser:-.07})`.
- `lint` untuk seri ini: jarak antar perubahan maksimal 3 detik, potongan minimal 0,35 detik.
- **Pertanyaan berantai** (dipelajari dari @theseomethod, "how to make a video go viral"): tiap baris menjawab pertanyaan sebelumnya sekaligus memunculkan yang baru. Uji naskah: tulis di samping tiap baris pertanyaan yang muncul di kepala penonton. Dua baris berturut-turut tanpa pertanyaan = tempat orang kabur, tulis ulang. Pertanyaan utama dari hook baru dijawab di ujung; bagian langkah bernomor paling rawan, jadi sisakan satu hal yang belum dijawab sampai langkah terakhir.
  Penandanya di `build.mjs`: `loop([['Terus uangnya ke mana?', buka, tutup, teksHilang], ...])`. Lingkaran merah kebuka selama belum dijawab, jadi centang hijau tepat di kata jawabannya. Contoh jadi: `cerita-3d/qris`, `tilang`, `air`. Kata yang sama kedua kali di satu baris: `t('b1','nggak:2')`. Benda bergerak yang punya `papan` (surat, plat, motor) didaftarkan ke `W.bebas(...)` supaya kamera nggak nabrak.
- Belajar dari kreator lain berarti meniru ritme dan struktur, bukan klip, kalimat, atau tokohnya.

## Seri "cek dulu" (`alat/cekdulu.mjs` + `template-cekdulu/`)

Gaya reel milik user yang paling banyak disimpan (views 16,7 rb, simpan 7,8%, bagikan 2,9%): hook 3D, "4 hal", empat kartu langkah, layar resmi yang disorot kuning, rekap ceklis, "kirim ke temen lu". Contoh jadi: `cek-dulu/krim`, `hp`, `umrah`. Mulai dari menyalin salah satunya, ganti `naskah.json`, `3d/adegan.js`, `build.mjs`, `assets/`, hapus `build/` dan `suara/`.

```bash
$A/buat.sh suara cek-dulu/baru
$A/buat.sh hook  cek-dulu/baru alat/dunia.html - 1 --cek 0,2,4      # cek adegan 3D
$A/buat.sh hook  cek-dulu/baru alat/dunia.html assets/hook.mp4 auto # sampai awal baris p1
$A/buat.sh susun cek-dulu/baru && $A/buat.sh intip cek-dulu/baru && $A/buat.sh render cek-dulu/baru
```

- `D=cekdulu(P,{judul})` memberi `hook`, `adegan`, `langkah(id,n,a,b,[baris1,baris2],[at1,at2],{pose,alis,g,plus:[teks,at]})`, `rekap`, `orang`, `selesai`. Bahan: `besar`, `teks`, `pil`, `kartu`, `foto` (potongan screenshot), `sorot` + `b.sorot`, `alamat`, `chat`. Bilah 4 segmen di kanan atas jalan sendiri.
- Yang bikin reel asalnya disimpan: situasi "lu" yang dibalik, cek pakai alat resmi, layar asli, batas yang jujur ("nomornya ketemu, belum tentu aman"), satu kasus bertanggal, rekap yang bisa di-screenshot.
- Tempat orang kabur di reel asalnya: 3 detik pertama (96 ke 64%, frame 0 gelap tanpa teks), 10-18 detik (penjelasan sebelum langkah), dan penutup. Jadi: teks hook terbaca di frame 0, pembalikannya sebelum detik 3, janji "4 hal" langsung setelah kasus, penutup di bawah 5 detik.
- Isi layar yang digambar ulang wajib dilabeli ilustrasi. Nama produk atau orang yang tidak perlu disebut disamarkan.

## Urutan kerja

**1. Riset.** Cek tiap klaim ke sumber asli dan cari aturan terbaru yang bisa membuat tipsnya basi. Nama menu HP dicocokkan dengan dokumentasi resmi. Klaim yang tidak terbukti dibuang. Simpan daftar sumber di README proyek.

**2. Naskah** (`naskah.json`). Satu kalimat per baris: `id`, `teks`, `jeda`.
- Hook menaruh penonton di dalam masalah, tanpa "di video ini". Lalu janji jumlah langkah, 3-4 langkah bernomor, rekap, satu ajakan.
- Sekitar 2,5 kata per detik. Maksimal 2:59. Kalau kepanjangan, potong langkah. Jangan percepat suara.
- Singkatan ditulis `{OTP|o te pe}`: kiri tampil di caption, kanan dibaca. Kata Inggris yang salah baca juga: `{install|instal}`.
- `jeda`: .16 dalam satu ide, .26 antar kalimat, .42 sebelum langkah baru.

**3. Suara.** Default Supertonic 3 (gratis, CPU, F1-F5 dan M1-M5). Tiap baris ditranskrip balik. Baris `RAGU` berarti transkripnya beda: ubah ejaan ucapannya, atau tambah `"ulang":1` untuk take baru. Rekaman tiap baris disimpan di `suara/` dan ikut di-commit (TTS tidak pernah menghasilkan take yang sama dua kali), jadi mengganti satu kalimat cuma membuat ulang kalimat itu.

Pilihan kedua, VoxCPM2 (gratis, Apache-2.0): `"mesin":"voxcpm","suara":"narator"` di naskah. Suaranya meniru `suara-acuan/<suara>.wav` + `.txt` (narator = suara desain, bukan orang asli; suara orang asli butuh izinnya). Pasang dengan `setup.sh voxcpm`. Lambat di CPU: sekitar 5x durasi suara, RAM 11 GB, jadi satu proses saja (dua proses kehabisan memori di mesin 16 GB) dan jalankan di latar.

**4. Rencana adegan sebelum kode.** Satu baris tabel per adegan: tugasnya, satu visual utama, framing, kata pemicu.

| Isi kalimat | Visual |
|---|---|
| Ancaman yang menimpa penonton | adegan 3D atau footage, jangan ikon |
| Aplikasi, menu, layar | screenshot asli. Kalau tidak ada, ilustrasi yang jelas-jelas kartun dan diberi tulisan "ilustrasi" |
| Perasaan atau konsep | gambar, teks besar, tokoh |

**5. Adegan** (`build.mjs`).

```js
beat('b4', t('b4')-.08, t('b5')-.08, {framing:'objek', latar:'kertas', isi:`<div id="b4-m">MATI</div>`}, b=>{
  b.slam('#b4-m', t('b4','mati'));          // mendarat tepat saat "mati" diucapkan
});
b.angka('#n','d7','delapan','80%')          // angka di layar wajib lewat ini
```
- `t('baris','awalan kata')`: kata yang tidak ada langsung menggagalkan build.
- Gerakan: `slam` kata kunci, `pop` kartu/ikon, `masuk` teks, `gores` garis (`pathLength="1"`), `ke` ubah elemen, `guncang`.
- SFX: wus dum dung pop tik ketik klik gores pasang gigit sedot koin. Musik: `tegang`, `jalan`.
- Latar: kertas, merah, hijau, emas, tinta, bening (di atas video hook).
- Tokoh: `tokoh('mb1',{pose})` + `tokoh:'mb1'` di opsi beat. Pose: diam, tunjuk, jempol, hp, telepon. Mulut dan kedipan otomatis. Warna bisa diganti.
- Area isi y 170-1400. Pita y 1440 ke bawah untuk caption, karena bagian paling bawah tertutup tombol Reels/TikTok.
- Jangan pasang CSS `transform` di elemen yang dianimasikan. GSAP menimpanya. Bungkus dengan div luar.
- Font-nya lebar: 13 huruf muat di 128px, 8 huruf di 196px. `intip` melaporkan teks yang keluar layar.

**6. Hook 3D** (opsional, `hook/`). Halaman Three.js dengan `window.siap` dan `window.gambar(t)`, murni fungsi `t`, membaca `build/kata.json` supaya ikut kata.
```bash
$A/buat.sh hook video-x hook/index.html x 1 --cek 0,0.5,2.4,4.1       # -> build/cek3d.jpg
$A/buat.sh hook video-x hook/index.html assets/hook.mp4 auto          # penuh, panjangnya ikut naskah, sekitar 0,4 dtk per frame
```
Harus ada yang bergerak di detik pertama. Isi penting jangan di y 1488-1590 (caption). Kalau naskah hook berubah, hook wajib dirender ulang.

**7. Lint** menggagalkan build kalau: lebih dari 1,6 detik tanpa visual baru, adegan kosong di awal, adegan lebih dari 7 detik, framing sama berurutan, tokoh di 2 detik pertama, angka tidak diucapkan, elemen animasi tidak ada, durasi lewat 2:59, aset online atau hilang. Perbaiki adegannya, jangan longgarkan aturannya.

**8. Lihat hasilnya.** `render` otomatis mencari area kosong. Tetap buka `build/lembar.jpg` (satu frame per detik) dan beberapa frame ukuran penuh. Render yang sukses belum berarti gambarnya benar. Target -14 LUFS, puncak di bawah -1 dBTP.

## Revisi

| Permintaan | Lakukan |
|---|---|
| Ganti kalimat | ubah satu baris naskah, lalu `suara`, `susun`, `render` |
| Kepanjangan | kecilkan `jeda`, lalu potong isi. Jangan ubah `kecepatan` |
| Visual telat atau kecepatan | ganti kata pemicunya, bukan menambah angka detik |

## Laporan ke user

Sebutkan durasi, suara, biaya, sumber fakta, dan apa yang tidak bisa dicek. Claude tidak bisa mendengar: minta user mengecek intonasi, pelafalan, dan volume musik. Ingatkan label konten AI saat posting. Jangan posting tanpa izin.
