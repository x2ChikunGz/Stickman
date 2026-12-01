#!/bin/bash
# 30 s test reel of the re-worked scenes from the subtitled master: emergency 1:50.5-2:01, hospital 2:24-2:32, ending 2:38-2:49.5
# Out: test/test30-master.mp4 (1920x1080 30 fps) and test/test30-delivery.mp4 (720p, small). Never upscaled.
set -e; cd "$(dirname "$0")"; mkdir -p test
SEG="[0:v]trim=110.5:121,setpts=PTS-STARTPTS[v0];[0:a]atrim=110.5:121,asetpts=PTS-STARTPTS,afade=t=out:st=10.2:d=0.3[a0];\
[0:v]trim=144:152,setpts=PTS-STARTPTS[v1];[0:a]atrim=144:152,asetpts=PTS-STARTPTS,afade=t=in:d=0.2,afade=t=out:st=7.7:d=0.3[a1];\
[0:v]trim=158:169.5,setpts=PTS-STARTPTS[v2];[0:a]atrim=158:169.5,asetpts=PTS-STARTPTS,afade=t=in:d=0.2[a2];\
[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]"
ffmpeg -v error -y -i one-bottle.mp4 -filter_complex "$SEG" -map "[v]" -map "[a]" -r 30 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k test/test30-master.mp4
ffmpeg -v error -y -i test/test30-master.mp4 -vf scale=1280:720 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k test/test30-delivery.mp4
ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact test/test30-master.mp4
ls -la test
