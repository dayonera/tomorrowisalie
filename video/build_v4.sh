#!/bin/bash
# Usage: ./build_v4.sh   -> out/v4/video4_tiktok.mp4 + video4_instagram.mp4 (1920x1080, 60fps, mono style)
D=$(cd "$(dirname "$0")" && pwd); OUT="$D/out/v4"; TMP=${TMPDIR:-/tmp}/v4; mkdir -p "$OUT" "$TMP"
export PAGE=mono.html D OUT TMP
one() { id=$1; q=$2; name=$3
  QUERY=$q node "$D/render.js" $id "$TMP/$name" 1920 1080 60 || exit 1
  ffmpeg -y -loglevel error -framerate 60 -i "$TMP/$name/f_%04d.png" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -movflags +faststart "$OUT/$name.mp4" && rm -rf "$TMP/$name"; }
export -f one
printf "%s\n" "01 x m01" "02 x m02" "03 x m03" "04 x m04" "05 x m05" "06 x m06" "07 x m07" "08 v=tiktok m08_tiktok" "08 v=insta m08_insta" | xargs -P 4 -L1 bash -c 'one $0 $1 $2'
for v in tiktok insta; do : > "$OUT/list_$v.txt"; for i in 01 02 03 04 05 06 07; do echo "file 'm$i.mp4'" >> "$OUT/list_$v.txt"; done; echo "file 'm08_$v.mp4'" >> "$OUT/list_$v.txt"
  ffmpeg -y -loglevel error -f concat -safe 0 -i "$OUT/list_$v.txt" -c copy "$OUT/silent_$v.mp4"; done
echo V4_DONE
