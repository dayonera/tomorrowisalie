#!/bin/bash
# Usage: ./build.sh [width height [lang]]   lang = en | fr | (empty = no captions)
#   -> out/<lang|notext>/sNN.mp4 for each scene + full.mp4 (all scenes joined)
# Default 1920x1080 (16:9). Needs node + playwright + ffmpeg.
D=$(cd "$(dirname "$0")" && pwd); W=${1:-1920}; H=${2:-1080}; LANGC=${3:-}; OUT="$D/out/${LANGC:-notext}"; export CAP_LANG=$LANGC
TMP=${TMPDIR:-/tmp}/tial_frames; mkdir -p "$OUT" "$TMP"
one() {
  id=$1
  node "$D/render.js" $id "$TMP/s$id" $W $H 60 || exit 1
  ffmpeg -y -loglevel error -framerate 60 -i "$TMP/s$id/f_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$OUT/s$id.mp4" && rm -rf "$TMP/s$id"
}
export -f one; export D W H TMP OUT CAP_LANG
printf "%s\n" 01 02 03 04 05 06 07 08 09 10 11 12 | xargs -P 4 -I{} bash -c 'one {}'
: > "$OUT/list.txt"; for i in 01 02 03 04 05 06 07 08 09 10 11 12; do echo "file 's$i.mp4'" >> "$OUT/list.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$OUT/list.txt" -c copy "$OUT/full.mp4" && echo "built full.mp4"
