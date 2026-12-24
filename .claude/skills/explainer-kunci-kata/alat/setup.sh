#!/usr/bin/env bash
# Pasang semua alat sekali. venv Python + paket Node, ditaruh di ~/.cache/kunci-kata.
set -euo pipefail
H="${KUNCI_KATA_HOME:-$HOME/.cache/kunci-kata}"; mkdir -p "$H"
[ -x "$H/venv/bin/python" ] || python3 -m venv "$H/venv"
"$H/venv/bin/python" -c "import supertonic,faster_whisper,torchaudio,scipy,soundfile" 2>/dev/null || {
  "$H/venv/bin/pip" -q install torch torchaudio --index-url https://download.pytorch.org/whl/cpu
  "$H/venv/bin/pip" -q install numpy scipy soundfile supertonic faster-whisper
}
cd "$H"; [ -f package.json ] || npm init -y >/dev/null
[ -d node_modules/hyperframes ] || npm i --silent hyperframes@0.10.67 gsap three @fontsource-variable/bricolage-grotesque
echo "siap: $H"
