#!/bin/bash
# Usage: sheet.sh <sceneId> <t1,t2,...>  -> prints path of a contact sheet PNG (3 columns)
S=/tmp/claude-0/-home-user-tomorrowisalie/479b6497-249e-51df-b635-a519f5ff33bc/scratchpad
D=$(cd "$(dirname "$0")" && pwd)
rm -rf $S/sh_$1; node $D/render.js $1 $S/sh_$1 sheet $2 || exit 1
N=$(ls $S/sh_$1 | wc -l)
ffmpeg -y -loglevel error -pattern_type glob -i "$S/sh_$1/c_*.png" -vf "scale=640:-1,tile=3x$(( (N+2)/3 )):padding=4:color=0x222222" -frames:v 1 $S/sheet_$1.png && echo $S/sheet_$1.png
