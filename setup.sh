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
# The channel's own narrator (Qwen3-TTS 0.6B, Apache 2.0) in its own Python, 2.5 GB. If this part fails, make.py voice says so and uses a backup voice.
narrator() {
  [ -x vq/bin/python ] || python3 -m venv vq || return 1
  vq/bin/python -c "import qwen_tts,sherpa_onnx" 2>/dev/null || { vq/bin/python -m pip install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu && vq/bin/python -m pip install -q qwen-tts==0.1.1 sherpa-onnx scipy soundfile; } || return 1
  Q=https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base/resolve/5d83992436eae1d760afd27aff78a71d676296fc; mkdir -p model/qwen06/speech_tokenizer
  for f in config.json generation_config.json merges.txt preprocessor_config.json tokenizer_config.json vocab.json model.safetensors speech_tokenizer/config.json speech_tokenizer/configuration.json speech_tokenizer/preprocessor_config.json speech_tokenizer/model.safetensors; do
    [ -s model/qwen06/$f ] || { curl -fsSL --retry 3 -o model/qwen06/$f.part $Q/$f && mv model/qwen06/$f.part model/qwen06/$f; } || return 1
  done
  echo "180b3b10eb1c9f1b4db7806d5475bae3071c0243c299d49926bab1da3b6946f6  model/qwen06/model.safetensors
836b7b357f5ea43e889936a3709af68dfe3751881acefe4ecf0dbd30ba571258  model/qwen06/speech_tokenizer/model.safetensors" | sha256sum -c - || return 1
  D=model/sherpa-onnx-whisper-base.en
  [ -s $D/base.en-tokens.txt ] || { curl -fsSL -o model/asr.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 && echo "475bc7052ce299c007f6d5d5407ba8601f819a2867f6eecee510ed17df581542  model/asr.tar.bz2" | sha256sum -c - && tar xjf model/asr.tar.bz2 -C model && rm model/asr.tar.bz2; } || return 1
  sysctl -w vm.overcommit_memory=1 >/dev/null 2>&1 || true
}
if narrator; then echo "narrator ready"; else echo "NARRATOR NOT READY: videos would get the backup voice"; fi
echo "kit ready"
