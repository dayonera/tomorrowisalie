#!/bin/bash
# Usage: [QUERY=v=insta] sheetm.sh <id> <t1,t2,...>  -> contact sheet of the mono scene (16:9), 3 per row
S=/tmp/claude-0/-home-user-tomorrowisalie/479b6497-249e-51df-b635-a519f5ff33bc/scratchpad
D=$(cd "$(dirname "$0")" && pwd)
rm -rf $S/shm_$1; PAGE=mono.html node $D/render.js $1 $S/shm_$1 sheet $2 1920 1080 || exit 1
N=$(ls $S/shm_$1 | wc -l)
ffmpeg -y -loglevel error -pattern_type glob -i "$S/shm_$1/c_*.png" -vf "scale=640:-1,tile=3x$(( (N+2)/3 )):padding=4:color=0x333333" -frames:v 1 $S/sheetm_$1.png && echo $S/sheetm_$1.png
