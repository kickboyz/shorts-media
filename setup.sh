#!/bin/bash
# One-time setup in a fresh workspace. Run from the kit's root folder.
set -e
cd "$(dirname "$0")"
pip install --break-system-packages -q kokoro-onnx soundfile scipy pillow playwright 2>&1 | grep -v WARNING || true
mkdir -p model fonts episodes
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s model/voices-v1.0.bin ] || curl -sSL -o model/voices-v1.0.bin $B/voices-v1.0.bin
[ -s model/kokoro-v1.0.onnx ] || curl -sSL -o model/kokoro-v1.0.onnx $B/kokoro-v1.0.onnx
echo "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d  model/voices-v1.0.bin
7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5  model/kokoro-v1.0.onnx" | sha256sum -c -
[ -d node_modules/three ] || { [ -f package.json ] || npm init -y >/dev/null; npm i --silent three@0.188.0 world-atlas@2 topojson-client@3; }
R=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s fonts/archivoblack.ttf ] || curl -fsSL -o fonts/archivoblack.ttf $R/archivoblack/ArchivoBlack-Regular.ttf
[ -s fonts/dmsans.ttf ] || curl -fsSL -o fonts/dmsans.ttf "$R/dmsans/DMSans%5Bopsz,wght%5D.ttf"
echo "kit ready"
