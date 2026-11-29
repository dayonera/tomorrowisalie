#!/bin/bash
# Usage: ./build.sh [width height]   -> out/sNN.mp4 for each scene + out/full.mp4 (all scenes joined)
# Default 1920x1080 (16:9). Needs node + playwright + ffmpeg.
D=$(cd "$(dirname "$0")" && pwd); W=${1:-1920}; H=${2:-1080}
TMP=${TMPDIR:-/tmp}/tial_frames; mkdir -p "$D/out" "$TMP"
one() {
  id=$1
  node "$D/render.js" $id "$TMP/s$id" $W $H 60 || exit 1
  ffmpeg -y -loglevel error -framerate 60 -i "$TMP/s$id/f_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$D/out/s$id.mp4" && rm -rf "$TMP/s$id"
}
export -f one; export D W H TMP
printf "%s\n" 01 02 03 04 05 06 07 08 09 10 11 12 | xargs -P 4 -I{} bash -c 'one {}'
: > "$D/out/list.txt"; for i in 01 02 03 04 05 06 07 08 09 10 11 12; do echo "file 's$i.mp4'" >> "$D/out/list.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$D/out/list.txt" -c copy "$D/out/full.mp4" && echo "built full.mp4"
