#!/bin/bash
# Master the build's audio to web loudness and burn the TH+EN subtitles.
# In: water_raw.mp4 (build.py output). Out: one-bottle.mp4 (subtitled) and one-bottle-clean.mp4 (no burned subs, use with subs/*.srt).
set -e; cd "$(dirname "$0")"
python3 timeline.py >/dev/null
AF="highpass=f=35,acompressor=threshold=-26dB:ratio=2.5:attack=15:release=250:makeup=2,loudnorm=I=-12.5:TP=-2.0:LRA=9,alimiter=limit=0.70:level=false"
ffmpeg -v error -y -i water_raw.mp4 -c:v copy -af "$AF" -ar 48000 -c:a aac -b:a 192k one-bottle-clean.mp4
ffmpeg -v error -y -i one-bottle-clean.mp4 -vf "ass=subs/water.ass:fontsdir=$HOME/.local/share/fonts" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a copy one-bottle.mp4
ls -la one-bottle*.mp4
