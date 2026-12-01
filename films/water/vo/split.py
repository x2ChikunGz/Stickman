"""Split each chosen ElevenLabs take into one file per line, at the [long pause] silences."""
import json, re, subprocess
TAKES = {"ton": ("raw/ton_a.mp3", 10, []), "yai": ("raw/yai_a.mp3", 6, []), "bird": ("raw/bird_a.mp3", 3, [(1, 2)]), "guard": ("raw/guard_a.mp3", 1, [])}
def dur(f): return float(subprocess.check_output(["ffprobe","-v","0","-show_entries","format=duration","-of","csv=p=0",f]))
out = {}
for who, (f, n, merge) in TAKES.items():
    log = subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af","silencedetect=noise=-40dB:d=0.45","-f","null","-"],capture_output=True,text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    D = dur(f); segs = []; a = 0.0
    for s, e in zip(st, en):
        if s > 0.05: segs.append([a, s])
        a = e
    if D - a > .1: segs.append([a, D])
    for i, j in reversed(merge): segs[i:j+1] = [[segs[i][0], segs[j][1]]]
    if who == "yai":   # "ดีจ้ะ" hides in line 3 (gap at 11.16-11.65); the last line has inner pauses
        segs = segs[:2] + [[segs[2][0], 11.16], [11.65, segs[2][1]], segs[3], [segs[4][0], segs[5][1]]]
    assert len(segs) == n, (who, segs)
    for k, (a, b) in enumerate(segs, 1):
        a = max(0, a - .06); b = min(D, b + .12); name = f"lines/{who}{k}.wav"
        subprocess.run(["ffmpeg","-v","error","-y","-ss",f"{a:.3f}","-to",f"{b:.3f}","-i",f,"-ar","48000","-ac","1",
                        "-af","afade=t=in:d=0.02,areverse,afade=t=in:d=0.06,areverse",name],check=True)
        out[f"{who}{k}"] = round(b - a, 3)
json.dump(out, open("lines.json","w"), indent=1); print(out)
