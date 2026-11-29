#!/bin/bash
# Usage: ./build_v3.sh <vertical|landscape> [lang]  -> out/v3/<format>/tNN.mp4 + video3_<format>_silent.mp4
D=$(cd "$(dirname "$0")" && pwd); FMT=${1:-vertical}; LANGC=${2:-en}
if [ "$FMT" = vertical ]; then W=1080; H=1920; else W=1920; H=1080; fi
OUT="$D/out/v3/$FMT"; TMP=${TMPDIR:-/tmp}/v3_$FMT; mkdir -p "$OUT" "$TMP"; export CAP_LANG=$LANGC
one() { id=$1
  node "$D/render.js" $id "$TMP/s$id" $W $H 60 || exit 1
  ffmpeg -y -loglevel error -framerate 60 -i "$TMP/s$id/f_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$OUT/$id.mp4" && rm -rf "$TMP/s$id"; }
export -f one; export D W H TMP OUT CAP_LANG
printf "%s\n" t01 t02 t03 t04 t05 t06 t07 | xargs -P 4 -I{} bash -c 'one {}'
: > "$OUT/list.txt"; for i in t01 t02 t03 t04 t05 t06 t07; do echo "file '$i.mp4'" >> "$OUT/list.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$OUT/list.txt" -c copy "$OUT/video3_${FMT}_silent.mp4" && echo "built $FMT"
