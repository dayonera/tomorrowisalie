#!/bin/bash
# Usage: CAP_LANG=en sheetv.sh <sceneId> <t1,t2,...> -> vertical (1080x1920) contact sheet, 6 per row
S=/tmp/claude-0/-home-user-tomorrowisalie/479b6497-249e-51df-b635-a519f5ff33bc/scratchpad
D=$(cd "$(dirname "$0")" && pwd)
rm -rf $S/shv_$1; node $D/render.js $1 $S/shv_$1 sheet $2 1080 1920 || exit 1
N=$(ls $S/shv_$1 | wc -l)
ffmpeg -y -loglevel error -pattern_type glob -i "$S/shv_$1/c_*.png" -vf "scale=300:-1,tile=${N}x1:padding=4:color=0x222222" -frames:v 1 $S/sheetv_$1.png && echo $S/sheetv_$1.png
