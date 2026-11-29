#!/bin/bash
# Usage: audio/mux.sh <lang>   -> out/<lang>_voice/sNN.mp4 (+ full.mp4) = captioned video + Sarah voice-over, sample-accurate
D=$(cd "$(dirname "$0")/.." && pwd); L=${1:-en}; O="$D/out/${L}_voice"; mkdir -p "$O"
declare -A OFF=([01]=0 [02]=2 [03]=8 [04]=11 [05]=15 [06]=21 [07]=23 [08]=30 [09]=33 [10]=37 [11]=44 [12]=48)
declare -A DUR=([01]=2 [02]=6 [03]=3 [04]=4 [05]=6 [06]=2 [07]=7 [08]=3 [09]=4 [10]=7 [11]=4 [12]=2)
for i in 01 02 03 04 05 06 07 08 09 10 11 12; do
  ffmpeg -y -loglevel error -i "$D/out/$L/s$i.mp4" -ss ${OFF[$i]} -t ${DUR[$i]} -i "$D/audio/sarah_voice.wav" \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af "apad=whole_dur=${DUR[$i]}" -t ${DUR[$i]} -movflags +faststart "$O/s$i.mp4"
done
: > "$O/list.txt"; for i in 01 02 03 04 05 06 07 08 09 10 11 12; do echo "file 's$i.mp4'" >> "$O/list.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$O/list.txt" -c copy "$O/full.mp4" && echo "built $O/full.mp4"
