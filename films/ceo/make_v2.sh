#!/bin/bash
# v2 soundtrack: mix -> high-pass 35 Hz + loudness -14 LUFS / -1 dBTP -> mux onto the unchanged picture.
set -e; cd "$(dirname "$0")"
STICKMAN_SCRIPTS="$(cd ../.. && pwd)/engine/vendor/stickman/scripts" python3 audio_mix_v2.py
ffmpeg -v error -y -i audio_v2.wav -af "highpass=f=35:poles=2,loudnorm=I=-14:TP=-1.2:LRA=11:linear=true,alimiter=limit=0.89:level=false" -ar 48000 audio_v2_master.wav
ffmpeg -v error -y -i silent.mp4 -i audio_v2_master.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart no-shortcut-v2.mp4
echo OK no-shortcut-v2.mp4
