#!/usr/bin/env bash
# Copy the product-intro template into a new project folder and install deps.
# usage: bash .claude/skills/product-intro/scaffold.sh <target-dir>
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
dest="${1:?usage: scaffold.sh <target-dir>}"
if [ -e "$dest" ]; then echo "$dest already exists, not overwriting" >&2; exit 1; fi
mkdir -p "$dest"
cp -r "$here/template/." "$dest/"
mkdir -p "$dest/out"
(cd "$dest" && npm install --no-audit --no-fund >/dev/null)
echo "Scaffolded $dest. Next: write $dest/briefs/<name>.json"
