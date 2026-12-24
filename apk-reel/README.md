# Undangan nikah yang bisa nguras rekening

Video explainer 9:16, 78 detik, bahasa Indonesia. Hasil: [`out/apk-reel.mp4`](out/apk-reel.mp4)

Dibuat dengan skill [`explainer-kunci-kata`](../.claude/skills/explainer-kunci-kata/SKILL.md). Semua gambar, tokoh, musik, dan SFX dibuat dari kode. Suara: Supertonic 3 (F2), suara AI.

## Fakta dan sumber

| Di video | Sumber |
|---|---|
| APK menyamar jadi undangan nikah, lalu membaca SMS berisi OTP | [Kaspersky Securelist, Tria Stealer](https://securelist.com/tria-stealer-collects-sms-data/115295/) |
| Resi paket dan surat tilang juga dipalsukan | [detikNews](https://news.detik.com/berita/d-6626079/marak-penipuan-modus-aplikasi-undangan-nikah-hingga-surat-tilang), [BCA](https://www.bca.co.id/id/informasi/awas-modus/2022/12/14/10/11/waspadai-penipuan-dengan-modus-kurir-paket-yang-mengirimkan-file-apk) |
| Uang bisa pindah dalam setengah jam; 80% korban lapor 12 jam setelah kejadian | Hudiyanto, Satgas PASTI OJK, [Kontan, 17 November 2026](https://keuangan.kontan.co.id/news/iasc-terima-741545-laporan-scam-80-korban-lapor-setelah-12-jam) |
| Lapor hanya lewat iasc.ojk.go.id | [ANTARA, mengutip Satgas PASTI](https://www.antaranews.com/berita/4743805/satgas-pasti-waspadai-penipuan-website-mengatasnamakan-iasc/) |
| "Pengelola izin", "Izinkan dari sumber ini" | [Bantuan Android](https://support.google.com/android/answer/9431959?hl=id) dan kode sumber Android bahasa Indonesia |

Catatan: sejak 30 September 2026 Android memeriksa verifikasi developer di Indonesia, tapi baru untuk instalasi dari toko aplikasi yang ikut serta ([Google](https://developer.android.com/developer-verification)). Cek lagi sebelum video dipakai ulang di 2027, karena aturannya akan diperluas.

Tante Ida, Rina, dan Adi adalah nama fiktif. Layar HP di video adalah ilustrasi.

## Bangun ulang

```bash
A=.claude/skills/explainer-kunci-kata/alat
$A/setup.sh
$A/buat.sh suara apk-reel
$A/buat.sh hook  apk-reel hook/index.html assets/hook.mp4 11.02   # hanya kalau kalimat hook berubah
$A/buat.sh susun apk-reel && $A/buat.sh render apk-reel
```
