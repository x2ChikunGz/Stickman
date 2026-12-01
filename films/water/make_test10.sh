#!/bin/bash
# 10 s character-acting test: emergency 1:55-2:00, hospital hands 2:26.5-2:29.5, ending drink 2:43-2:45
set -e; cd "$(dirname "$0")"; mkdir -p test
SEG="[0:v]trim=115:120,setpts=PTS-STARTPTS[v0];[0:a]atrim=115:120,asetpts=PTS-STARTPTS[a0];[0:v]trim=146.5:149.5,setpts=PTS-STARTPTS[v1];[0:a]atrim=146.5:149.5,asetpts=PTS-STARTPTS[a1];[0:v]trim=163:165,setpts=PTS-STARTPTS[v2];[0:a]atrim=163:165,asetpts=PTS-STARTPTS[a2];[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]"
ffmpeg -v error -y -i one-bottle.mp4 -filter_complex "$SEG" -map "[v]" -map "[a]" -r 30 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k test/test10-master.mp4
ffmpeg -v error -y -i test/test10-master.mp4 -vf scale=1280:720 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 96k test/test10-delivery.mp4
ls -la test/test10*
