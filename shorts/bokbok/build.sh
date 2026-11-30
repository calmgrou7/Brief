#!/usr/bin/env bash
# 복복상담소 캐릭터 쇼츠 빌드: 본편(28초) + 브릿지노드 엔딩 다크(7초) + 오르골 사운드 → bokbok-shorts.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
SCENE=bokbok/scene.html node render.js bokbok/main-silent.mp4 30 >/dev/null
[[ -f ending/bridgenode-ending-dark.mp4 ]] || SCENE='ending/ending.html?theme=dark' node render.js ending/bridgenode-ending-dark.mp4 30 >/dev/null
cd bokbok && python3 audio.py audio.wav
ffmpeg -v error -y -i main-silent.mp4 -i ../ending/bridgenode-ending-dark.mp4 -i audio.wav \
  -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[2:a]aresample=48000,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart bokbok-shorts.mp4
rm -f main-silent.mp4 audio.wav
echo "✅ bokbok/bokbok-shorts.mp4"
