#!/usr/bin/env python3
"""Visual QA for a rendered film (reusable across films).

usage: qa.py <film-folder> <video.mp4> [--from S --to S] [--motion "113:117.5,146:150"] [--times "30,40,..."] [--subs subs/x.ass]

Reads the per-frame state that build.py writes (shots/st_*.json: people, hands, contacts and, when the film calls qaCam(cam),
the camera) and the rendered video, then writes <film>/qa/:
  report.md            every check with frame ranges
  shots_sheet.jpg      one frame from the middle of every shot
  motion_<a>_<b>.jpg   5 frames per second across an action
  review_sheet.jpg     the review timestamps (--times)
Checks: IK reach (locked arms), hand-to-prop contact, foot skate, off-screen / head-crop under the camera,
flicker (luma jumps away from cuts), subtitle safe area + subtitles over faces, character scale consistency."""
import argparse, glob, json, math, os, re, subprocess, sys
from pathlib import Path

W, H, FPS = 1920, 1080, 30
HR, STAND = 96, 485 + 22          # rig head radius, feet-to-origin (keep in sync with chars.js)

def ranges(frames, gap=2):
    out = []
    for f in sorted(frames):
        if out and f - out[-1][1] <= gap: out[-1][1] = f
        else: out.append([f, f])
    return out

def fmt(rs, n=6):
    s = ", ".join(f"{a/FPS:.2f}-{b/FPS:.2f}s" if a != b else f"{a/FPS:.2f}s" for a, b in rs[:n])
    return s + (f" (+{len(rs)-n} more)" if len(rs) > n else "")

def ff(*a, **k): return subprocess.run(["ffmpeg", "-v", "error", "-y", *a], **k)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("folder"); ap.add_argument("video")
    ap.add_argument("--from", dest="t0", type=float, default=0); ap.add_argument("--to", dest="t1", type=float, default=1e9)
    ap.add_argument("--motion", default=""); ap.add_argument("--times", default=""); ap.add_argument("--subs", default="")
    o = ap.parse_args(); F = Path(o.folder); out = F / "qa"; out.mkdir(exist_ok=True)
    info = json.load(open(F / "film.json")); cuts = info["cuts"] + [round(e["t"] * FPS) for e in info.get("events", []) if e.get("k") == "setup"]   # in-shot camera set-ups count as cuts
    S = []
    for p in sorted(glob.glob(str(F / "shots" / "st_*.json"))): S += json.load(open(p))
    S = [s for s in S if o.t0 <= s["t"] <= o.t1]; S.sort(key=lambda s: s["f"])
    rep = [f"# Visual QA — {F.name}", "", f"frames checked: {len(S)} ({o.t0:.1f}–{min(o.t1, info['dur']):.1f}s)", ""]
    def section(title, rows): rep.extend([f"## {title}", *(rows or ["- pass"]), ""])

    # 1 reach: arms past their length read as locked/straight
    reach = {}
    for s in S:
        for n, p in s["people"].items():
            for k, v in (p.get("over") or {}).items():
                if v and v > 8: reach.setdefault(f"{n}.{k}", []).append(s["f"])
    section("IK reach (arm locked straight, > 8 rig units past reach)", [f"- {k}: {fmt(ranges(v))}" for k, v in sorted(reach.items())])
    # 2 contacts: hand-to-prop / hand-to-hand points must stay together
    con = {}
    for s in S:
        for name, a, b in s.get("contacts", []):
            d = math.hypot(a[0]-b[0], a[1]-b[1])
            if d > 6: con.setdefault(name, []).append((s["f"], d))
    section("Hand/prop contact (> 6 px apart)", [f"- {k}: max {max(d for _, d in v):.0f}px at {fmt(ranges([f for f, _ in v]))}" for k, v in sorted(con.items())])
    # 3 foot skate: a planted foot (settle) that moves in world space
    sk = {}
    prev = {}
    for s in S:
        for n, p in s["people"].items():
            w = p.get("world")
            if w and prev.get(n) and p.get("settle") and prev[n][0] == s["f"] - 1:
                for k in ("l", "r"):
                    if k in w and k in prev[n][1] and math.hypot(w[k][0]-prev[n][1][k][0], w[k][1]-prev[n][1][k][1]) > 3: sk.setdefault(n, []).append(s["f"])
            if w: prev[n] = (s["f"], w)
    section("Foot skate (planted foot moving > 3 px/frame)", [f"- {k}: {fmt(ranges(v))}" for k, v in sorted(sk.items())])
    # 4 framing: needs the camera (film calls qaCam(cam))
    off, crop, nocam = {}, {}, 0
    for s in S:
        c = s.get("cam")
        if not c: nocam += 1; continue
        cut = s["f"] in cuts
        for n, p in s["people"].items():
            if not p.get("s"): continue
            hx, hy = p["x"], p["y"] + (-HR - 20) * p["s"]
            sx, sy = (hx - c["x"]) * c["z"] + W/2, (hy - c["y"]) * c["z"] + H/2; r = HR * p["s"] * c["z"]
            if -r < sx < W + r and sy - r < 0 < sy + r * .2 and r < H * .22: crop.setdefault(n, []).append(s["f"])     # head cut by the top edge in a non-close shot
            if (sx < -r or sx > W + r) and not p.get("walk"): off.setdefault(n, []).append(s["f"])
    rows = [f"- {k}: head cut by frame top at {fmt(ranges(v))}" for k, v in sorted(crop.items())]
    rows += [f"- {k}: off screen while not walking at {fmt(ranges(v))} (check: intended for OTS/inserts?)" for k, v in sorted(off.items())]
    if nocam: rows.append(f"- {nocam} frames have no camera in the report (film does not call qaCam)")
    section("Framing / crop", rows)
    # 5 scale consistency per character within a shot
    sc = {}
    for s in S:
        for n, p in s["people"].items():
            if p.get("s"): sc.setdefault((s["sh"], n), set()).add(round(p["s"], 3))
    section("Character scale consistency (scale changes inside one shot)", [f"- shot {sh} {n}: {sorted(v)}" for (sh, n), v in sorted(sc.items()) if len(v) > 2])
    # 6 flicker: mean luma jumps away from cuts
    r = subprocess.run(["ffprobe", "-v", "error", "-f", "lavfi", "-i", f"movie={o.video},signalstats", "-show_entries", "frame_tags=lavfi.signalstats.YAVG", "-of", "csv=p=0"], capture_output=True, text=True)
    Y = [float(v) for v in r.stdout.split() if re.match(r"^[\d.]+$", v)]
    fl = [i for i in range(1, len(Y)) if abs(Y[i]-Y[i-1]) > 14 and not any(abs(i - c) <= 1 for c in cuts) and o.t0 <= i/FPS <= o.t1]
    section("Flicker (luma jump > 14 away from cuts)", [f"- {fmt(ranges(fl), 10)}"] if fl else [])
    # 7 subtitles: safe area and faces under the subtitle box
    rows = []
    if o.subs and os.path.exists(F / o.subs):
        ass = open(F / o.subs).read(); st = {}
        for m in re.finditer(r"Style: (\w+),[^,]+,(\d+),(?:[^,]*,){15}(\d+),(\d+),\d+,(\d+),", ass): st[m[1]] = (int(m[2]), int(m[3]), int(m[4]), int(m[5]))
        for name, (size, al, ml, mv) in st.items():
            bottom = H - mv if al == 2 else mv + size
            safe = H * .9 if al == 2 else H * .1
            ok = bottom <= H - H * .1 + 2 if al == 2 else mv >= H * .05
            rows.append(f"- style {name}: size {size}px, {'bottom' if al == 2 else 'top'} edge at y={bottom if al == 2 else mv} → {'inside' if ok else 'OUTSIDE'} the 90% title-safe area")
        ev = [(sum(float(x) * k for x, k in zip(re.split('[:]', a), (3600, 60, 1))), sum(float(x) * k for x, k in zip(re.split('[:]', b), (3600, 60, 1))), sty)
              for a, b, sty in re.findall(r"Dialogue: \d+,([\d:.]+),([\d:.]+),(\w+),", ass)]
        hit = {}
        for s in S:
            c = s.get("cam")
            if not c: continue
            on = [e for e in ev if e[0] <= s["t"] <= e[1] and st.get(e[2], (0, 2))[1] == 2]
            if not on: continue
            top = min(H - st[e[2]][3] - st[e[2]][0] * 1.25 for e in on)
            for n, p in s["people"].items():
                if not p.get("s"): continue
                hy = (p["y"] + (-HR - 20) * p["s"] - c["y"]) * c["z"] + H/2; hx = (p["x"] - c["x"]) * c["z"] + W/2
                if top - 10 < hy < H and 0 < hx < W: hit.setdefault(n, []).append(s["f"])
        rows += [f"- subtitles over {k}'s face: {fmt(ranges(v))}" for k, v in sorted(hit.items())] or ["- no face under a subtitle"]
    section("Subtitles", rows)
    # sheets from the real render
    def sheet(times, name, cols=4, w=480):
        tmp = out / "_f"; tmp.mkdir(exist_ok=True); fs = []
        for i, t in enumerate(times):
            p = tmp / f"{i:03d}.jpg"; ff("-ss", f"{t:.3f}", "-i", o.video, "-frames:v", "1", "-vf", f"scale={w}:-1,drawtext=text='{t:.2f}s':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.5", str(p)); fs.append(p)
        rows_ = math.ceil(len(fs) / cols)
        ff("-framerate", "1", "-i", str(tmp / "%03d.jpg"), "-vf", f"tile={cols}x{rows_}", "-frames:v", "1", str(out / name))
        for p in fs: p.unlink()
        tmp.rmdir()
    C0 = info["cuts"]; shots = [((C0[i] + C0[i+1]) / 2) / FPS for i in range(len(C0) - 1) if o.t0 <= C0[i+1] / FPS and C0[i] / FPS <= o.t1]
    sheet(shots, "shots_sheet.jpg")
    for rg in filter(None, o.motion.split(",")):
        a, b = map(float, rg.split(":")); n = max(5, int((b - a) * 5)); sheet([a + (b - a) * i / (n - 1) for i in range(n)], f"motion_{a:g}_{b:g}.jpg", cols=5, w=384)
    if o.times: sheet([float(x) for x in o.times.split(",")], "review_sheet.jpg")
    open(out / "report.md", "w").write("\n".join(rep)); print("\n".join(rep)); print("sheets in", out)

if __name__ == "__main__": main()
