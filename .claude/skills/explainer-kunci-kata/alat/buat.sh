#!/usr/bin/env bash
# buat.sh baru <folder>           salin template jadi proyek baru
# buat.sh suara|dunia|susun|intip|hook|cek|render|sinkron|semua <folder> [opsi]
set -euo pipefail
A="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; export ALAT="$A" KUNCI_KATA_HOME="${KUNCI_KATA_HOME:-$HOME/.cache/kunci-kata}"
T="${1:-}"; P="${2:-}"; [ -n "$T" ] && [ -n "$P" ] || { sed -n 2,3p "$0"; exit 2; }; shift 2
PY="$KUNCI_KATA_HOME/venv/bin/python"; HF="$KUNCI_KATA_HOME/node_modules/.bin/hyperframes"
suara(){ local py="$PY"; grep -q '"voxcpm"' "$P/naskah.json" && py="$KUNCI_KATA_HOME/venv-vox/bin/python"; "$py" "$A/suara.py" "$P" 2>&1 | grep -E "^(vo |RAGU|Traceback|[A-Za-z]*Error)|File \"" ; test "${PIPESTATUS[0]}" = 0; }
susun(){ node "$P/build.mjs" && "$PY" "$A/mix.py" "$P" && node "$A/lint.mjs" "$P" && { ! grep -q 'id="foto' "$P/index.html" || [ ! -d "$P/build/frame3d" ] || "$PY" "$A/kedip.py" "$P"; }; }
render(){ mkdir -p "$P/out"; local o="$P/out/$(basename "$(cd "$P" && pwd)").mp4"; "$HF" render "$P" -o "$o" -f 30 -q high -w "${PEKERJA:-3}" --quiet
  # pakai mix.wav apa adanya: HyperFrames menurunkan volume kalau puncaknya lewat
  ffmpeg -v error -y -i "$o" -i "$P/assets/mix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "$P/build/akhir.mp4" && mv "$P/build/akhir.mp4" "$o"; hasil "$o"; }
hasil(){ ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of default=nw=1 "$1" | tr '\n' ' '; echo
  ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:  |Peak:"
  ffmpeg -v error -y -i "$1" -vf "fps=1,scale=180:-1,tile=12x$(( ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" | cut -d. -f1) + 12) / 12 ))" -frames:v 1 "$P/build/lembar.jpg"; "$PY" "$A/kosong.py" "$P" "$1"; echo "LIHAT: $P/build/lembar.jpg"; }
case "$T" in
  baru) [ -e "$P" ] && { echo "$P sudah ada"; exit 1; }; cp -r "$A/../template" "$P"; mkdir -p "$P/assets"
        cp "$KUNCI_KATA_HOME/node_modules/gsap/dist/gsap.min.js" "$P/assets/"; cp "$KUNCI_KATA_HOME/node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2" "$P/assets/bricolage.woff2"; echo "proyek: $P";;
  suara) suara;; susun) susun;; render) render;; hasil) hasil "$1";;
  intip) node "$A/intip.mjs" "$P" "$@";;
  dunia) node "$A/hook3d.mjs" "$P" alat/dunia.html assets/dunia.mp4 penuh --skala "${SKALA:-.75}" "$@";;  # --ulang 31.5,33 = rentang itu saja
  hook) node "$A/hook3d.mjs" "$P" "$@";;
  sinkron) "$PY" "$A/sinkron.py" "$P" "$P/out/$(basename "$(cd "$P" && pwd)").mp4";;
  cek) o="$("$HF" check "$P" 2>/dev/null || true)"; grep -A1 "✗" <<<"$o" || echo "hyperframes: tidak ada error"; echo "(text_occluded pas pergantian adegan itu wajar: adegan baru menutup yang lama)";;
  semua) suara && susun && render;;
  *) sed -n 2,3p "$0"; exit 2;;
esac
