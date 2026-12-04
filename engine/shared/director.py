#!/usr/bin/env python3
"""Character director: checks every frame of a film for poses and motion that no human would make.

usage: director.py <film-folder> --from S --to S [--step 1] [--out qa/director.md] [--json]
It drives the film page (no video encode), collects the per-frame character report (engine/shared/report_ext.js),
rebuilds the joints with the rig's own IK and applies the rules in engine/CHARACTER_DIRECTION.md.
Prints findings grouped by rule with time ranges, worst first, and writes them to <film>/qa/director.md (+ .json)."""
import argparse, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vendor" / "stickman" / "scripts"))
from playwright.sync_api import sync_playwright
from common import browser_args, is_3d, page_url

FPS = 30
# rig constants (engine/vendor/stickman/engine/chars.js)
UA, FA, HR, TH, THIGH, SHIN, STANDY, TW = 102, 98, 96, 235, 130, 130, 485, 215
SH = {"l": (-TW/2 + 34, 34), "r": (TW/2 - 34, 34)}
HIP = {"l": (-46, TH - 14), "r": (46, TH - 14)}

def ik(s, t, a, b, d):                     # same two-bone IK as core.js
    dx, dy = t[0]-s[0], t[1]-s[1]; dist = math.hypot(dx, dy); reach = a + b - .5
    if dist > reach: dx, dy, dist = dx*reach/dist, dy*reach/dist, reach
    dist = max(dist, abs(a - b) + 1); ca = max(-1, min(1, (a*a + dist*dist - b*b) / (2*a*dist))); ang = math.atan2(dy, dx) + d*math.acos(ca)
    return (s[0] + math.cos(ang)*a, s[1] + math.sin(ang)*a), (s[0]+dx, s[1]+dy)

def inner(a, j, c):                        # interior angle at joint j (degrees)
    v1, v2 = (a[0]-j[0], a[1]-j[1]), (c[0]-j[0], c[1]-j[1]); n = math.hypot(*v1)*math.hypot(*v2) or 1
    return math.degrees(math.acos(max(-1, min(1, (v1[0]*v2[0] + v1[1]*v2[1]) / n))))

def seg_circle(a, b, c, r):                # does segment a-b pass within r of c
    ax, ay, bx, by = a[0]-c[0], a[1]-c[1], b[0]-c[0], b[1]-c[1]; dx, dy = bx-ax, by-ay; L = dx*dx + dy*dy or 1
    t = max(0, min(1, -(ax*dx + ay*dy) / L)); return math.hypot(ax + t*dx, ay + t*dy) < r

def has(p, *acts): return any(a in (p.get("act") or "") for a in acts)

RULES = {  # id: (severity, short Thai/English description)
 "knee_backward": (3, "เข่างอผิดทาง (หันหน้าไปทางหนึ่ง เข่าพับไปอีกทาง) / knee bends backwards"),
 "knee_closed":   (2, "เข่าพับเกินสรีระ (< 35°) / knee over-flexed"),
 "elbow_closed":  (2, "ศอกพับเกินสรีระ (< 30°) / elbow over-flexed"),
 "arm_locked":    (2, "แขนตึงเป็นไม้ (เอื้อมเกินความยาวแขน) / locked straight arm"),
 "arm_face":      (3, "แขน/มือพาดผ่านหน้า / arm crosses the face"),
 "neck":          (2, "คอเอียงเกิน 35° / neck tilt beyond 35°"),
 "spine_back":    (2, "หลังแอ่นไปข้างหลังเกิน 20° / leaning back > 20°"),
 "spine_fwd":     (1, "ก้มตัวเกิน 70° / bending forward > 70°"),
 "balance":       (3, "ยืนเสียสมดุล (ศูนย์ถ่วงไม่อยู่เหนือเท้า) / standing off-balance"),
 "float":         (3, "เท้าลอยจากพื้นทั้งสองข้าง (ไม่ได้เดิน/นั่ง) / both feet off the floor"),
 "pop":           (2, "ข้อต่อกระตุกข้ามเฟรม (ไม่ใช่จุดตัด) / joint pops between frames"),
 "frozen":        (1, "นิ่งเหมือนรูปปั้นเกิน 3 วิ / frozen like a statue > 3 s"),
 "stare":         (1, "ไม่กะพริบตาเกิน 6 วิ / no blink > 6 s"),
 "gaze_back":     (1, "ตามองไปทางหลังตัว / eyes look behind the body"),
 "twin":          (1, "แขนสองข้างท่าเดียวกันเป๊ะนานเกิน 2 วิ / mirrored arms (twinning) > 2 s"),
 "arm_hidden":    (3, "แขนหายไปทั้งแขน (วาดไว้หลังลำตัวแล้วถูกบัง) / an arm hidden behind the torso"),
 "hand_in_body":  (2, "มือจมเข้าไปในลำตัว / hand buried inside the torso"),
}

def analyse(frames, cuts):
    out = {k: [] for k in RULES}; prev = {}; still = {}; lastblink = {}; twin = {}; floor_est = {}
    cutset = set(cuts)
    for fr in frames:
        f = fr["f"]
        for n, p in fr["people"].items():
            if not p.get("s") or p.get("feet") is None and not p.get("noLegs"): continue
            face = p.get("face") or 1; bend = p.get("bend") or 0; tilt = p.get("tilt") or 0
            lying = has(p, "lie"); sitting = has(p, "sit"); kneel = has(p, "kneel", "crouch")
            # ---- legs ----
            if not p.get("noLegs") and not lying and p.get("feet"):
                for k in ("l", "r"):
                    foot = p["feet"].get(k)
                    if not foot: continue
                    kd = (p.get("kneeDir") or {}).get(k) or (1 if face < 0 else -1)
                    knee, ank = ik(HIP[k], foot, THIGH, SHIN, kd)
                    # knee should sit on the facing side of the hip-ankle line (forward), except a kneeling back leg
                    cross = (ank[0]-HIP[k][0])*(knee[1]-HIP[k][1]) - (ank[1]-HIP[k][1])*(knee[0]-HIP[k][0])
                    bent = inner(HIP[k], knee, ank) < 172
                    fwd = (knee[0] - (HIP[k][0] + ank[0]) / 2) * face
                    if bent and fwd < -6 and not (kneel and (p.get("kneeDir") or {}).get(k)): out["knee_backward"].append((f, n, k))
                    if inner(HIP[k], knee, ank) < 35: out["knee_closed"].append((f, n, k))
            # ---- arms ----
            ht = p.get("hands_t") or {}; head = (p.get("headX") or 0, -HR - 20 + (p.get("headY") or 0))
            for k in ("l", "r"):
                if (p.get("behind") or {}).get(k):
                    hd0 = (p.get("hand") or {}).get(k)
                    if hd0 and abs(hd0[0]) < TW/2 + 10 and -20 < hd0[1] < TH + 10: out["arm_hidden"].append((f, n, k))
                over = (p.get("over") or {}).get(k) or 0
                if over > 8 and not has(p, "lie"): out["arm_locked"].append((f, n, k))
                el, hd = (p.get("elbow") or {}).get(k), (p.get("hand") or {}).get(k)
                if el and hd:
                    if inner(SH[k], el, hd) < 30: out["elbow_closed"].append((f, n, k))
                    if (seg_circle(el, hd, head, HR*.55) or seg_circle(SH[k], el, head, HR*.55)) and not has(p, "phone", "drink", "face"): out["arm_face"].append((f, n, k))
                    if abs(hd[0]) < TW/2 - 30 and 60 < hd[1] < TH - 30 and not (p.get("behind") or {}).get(k) and not has(p, "hold", "tuck", "drink", "phone") and not (has(p, "sit") and hd[1] > 160):
                        # hand deep in the middle of the shirt with the elbow behind it reads as a hand buried in the body
                        if abs(el[0]) < TW/2 - 20: out["hand_in_body"].append((f, n, k))
            # ---- spine / neck / gaze ----
            if abs(tilt) > .62 and not lying: out["neck"].append((f, n, ""))
            if bend * face < -.35 and not lying: out["spine_back"].append((f, n, ""))
            if bend * face > 1.22 and not lying: out["spine_fwd"].append((f, n, ""))
            if (p.get("look") or 0) * face < -.65: out["gaze_back"].append((f, n, ""))
            # ---- balance + floor contact (standing only) ----
            if p.get("feet") and not (p.get("walk") or sitting or lying or kneel or p.get("noLegs")):
                fl, fr_ = p["feet"]["l"], p["feet"]["r"]; lo, hi = min(fl[0], fr_[0]) - 40, max(fl[0], fr_[0]) + 40
                com = math.sin(bend) * 160            # upper body mass shifts with the lean (rig units at hip height)
                if not lo <= com <= hi: out["balance"].append((f, n, ""))
                fb = max(p["y"] + (fl[1] + 34) * p["s"], p["y"] + (fr_[1] + 34) * p["s"])          # lowest shoe bottom in world space
                key2 = (n, fr["sh"]); floor_est[key2] = max(floor_est.get(key2, fb), fb)
                if fb < floor_est[key2] - 18 * p["s"] and not has(p, "jump", "ride", "sit"): out["float"].append((f, n, ""))
            # ---- motion: pops, frozen, blink, twinning ----
            key = (n,); cur = {"x": p["x"], "y": p["y"], "hl": (p.get("hand") or {}).get("l"), "hr": (p.get("hand") or {}).get("r"), "tilt": tilt}
            if key in prev and prev[key][0] == f - 1 and f not in cutset and (f - 1) not in cutset:
                q = prev[key][1]; s = p["s"]
                for hk in ("hl", "hr"):
                    if cur[hk] and q[hk] and math.hypot(cur[hk][0]-q[hk][0], cur[hk][1]-q[hk][1]) * s > 60: out["pop"].append((f, n, hk[1]))
                if math.hypot(cur["x"]-q["x"], cur["y"]-q["y"]) > 45 and not p.get("walk"): out["pop"].append((f, n, "body"))
                moved = math.hypot(cur["x"]-q["x"], cur["y"]-q["y"]) + abs(cur["tilt"]-q["tilt"])*100 + sum(math.hypot(cur[h][0]-q[h][0], cur[h][1]-q[h][1]) for h in ("hl", "hr") if cur[h] and q[h])
                still[n] = still.get(n, 0) + 1 if moved < .05 else 0
                if still[n] > 3 * FPS: out["frozen"].append((f, n, ""))
            prev[key] = (f, cur)
            if (p.get("blink") or 0) > .5: lastblink[n] = f
            elif f - lastblink.setdefault(n, f) > 6 * FPS and not lying: out["stare"].append((f, n, "")); lastblink[n] = f
            hl, hr = (p.get("hand") or {}).get("l"), (p.get("hand") or {}).get("r")
            if hl and hr and abs(hl[0] + hr[0]) < 6 and abs(hl[1] - hr[1]) < 6 and not p.get("walk"):
                twin[n] = twin.get(n, 0) + 1
                if twin[n] > 2 * FPS: out["twin"].append((f, n, ""))
            else: twin[n] = 0
    return out

def ranges(items):
    by = {}
    for f, n, k in items: by.setdefault(f"{n}{('.' + k) if k else ''}", []).append(f)
    res = {}
    for key, fs in by.items():
        fs.sort(); rs = []
        for f in fs:
            if rs and f - rs[-1][1] <= 2: rs[-1][1] = f
            else: rs.append([f, f])
        res[key] = rs
    return res

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("folder"); ap.add_argument("--from", dest="t0", type=float, default=0); ap.add_argument("--to", dest="t1", type=float, default=1e9)
    ap.add_argument("--step", type=int, default=1); ap.add_argument("--out", default="qa/director.md")
    o = ap.parse_args(); F = Path(o.folder)
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=browser_args(is_3d(str(F)))); g = b.new_page(viewport={"width": 1920, "height": 1080})
        g.goto(page_url(str(F))); g.wait_for_function("window.READY", timeout=120000)
        dur, cuts = g.evaluate("[window.DUR, window.CUTF]")
        setups = g.evaluate("(window.EVENTS||[]).filter(e=>e.k==='setup').map(e=>Math.round(e.t*30))")
        f0, f1 = int(o.t0 * FPS), int(min(o.t1, dur) * FPS)
        frames = [g.evaluate("i=>renderAt(i/30)", f) for f in range(f0, f1, o.step)]
        b.close()
    res = analyse(frames, list(cuts) + setups)
    rows = [f"# Character director — {F.resolve().name} {o.t0:.1f}–{min(o.t1, dur):.1f}s ({len(frames)} frames)", ""]
    order = sorted(RULES, key=lambda k: (-RULES[k][0], -len(res[k])))
    js = {}
    for k in order:
        sev, desc = RULES[k]; rs = ranges(res[k])
        js[k] = {who: [[a/FPS, b2/FPS] for a, b2 in r] for who, r in rs.items()}
        mark = "✗" if rs else "✓"
        rows.append(f"## {mark} [{'!' * sev}] {k}: {desc}")
        for who, r in rs.items():
            rows.append(f"- {who}: " + ", ".join(f"{a/FPS:.2f}-{b2/FPS:.2f}s" if a != b2 else f"{a/FPS:.2f}s" for a, b2 in r[:8]) + (f" (+{len(r)-8})" if len(r) > 8 else ""))
        rows.append("")
    out = F / o.out; out.parent.mkdir(exist_ok=True); out.write_text("\n".join(rows)); (out.with_suffix(".json")).write_text(json.dumps(js, indent=1))
    print("\n".join(rows))

if __name__ == "__main__": main()
