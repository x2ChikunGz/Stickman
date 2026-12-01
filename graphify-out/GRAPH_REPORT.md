# Graph Report - Stickman  (2026-12-01)

## Corpus Check
- 64 files · ~26,696 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: .npy 23, (none) 3, .srt 2)

## Summary
- 551 nodes · 907 edges · 42 communities (22 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00789cac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Facts
- CLAUDE.md
- Work log
- README.md
- tts.py
- Mix
- film.js
- core.js
- actions.js
- engine/props.js
- pose.js
- style_ink.js
- cafe.js
- camera.js
- audio_mix_v2.py
- water/film.js
- environment.js
- chars.js
- shared/props.js
- motion.js
- Visual QA —
- Stickman visual engine
- TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569
- lines.js
- acting.js
- ขอให้ช่วยตรวจหนังสั้น "น้ำเปล่าขวดเดียว" (One Bottle of Water)
- timeline.py
- rig.js
- build_film.sh
- make_test30.sh
- qa_film.sh
- Character director — water 110.0–170.0s (1800 frames)
- director.py
- make_test10.sh

## God Nodes (most connected - your core abstractions)
1. `Mix` - 34 edges
2. `draw()` - 25 edges
3. `Character director — water 113.0–168.0s (1650 frames)` - 18 edges
4. `ffmpeg()` - 15 edges
5. `main()` - 15 edges
6. `Work log` - 14 edges
7. `main()` - 11 edges
8. `main()` - 11 edges
9. `_lp()` - 11 edges
10. `draw()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `draw()` --indirect_call--> `propPhone()`  [INFERRED]
  films/water/film.js → engine/shared/props.js
- `API` --references--> `otsShoulder()`  [INFERRED]
  engine/STYLE_INK.md → engine/shared/camera.js
- `Reference read-out (นายจ๋อง, public thumbnail of "บ้านเช่าเดือนละ 1,500 บาท", YouTube r4uM3eFLxng)` --references--> `inkMood()`  [INFERRED]
  engine/STYLE_INK.md → engine/shared/style_ink.js
- `API` --references--> `otsShoulderInk()`  [INFERRED]
  engine/STYLE_INK.md → engine/shared/style_ink.js
- `3. Fixes that are now part of the engine` --references--> `actDrink()`  [INFERRED]
  engine/CHARACTER_DIRECTION.md → engine/shared/actions.js

## Import Cycles
- None detected.

## Communities (42 total, 20 thin omitted)

### Community 0 - "Facts"
Cohesion: 0.29
Nodes (6): Engine (ใช้อันนี้ทำหนังทุกเรื่อง), Facts, Network gotchas, Setup, Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin), User preferences

### Community 2 - "Work log"
Cohesion: 0.13
Nodes (14): 2026-11-30 — Openverse SFX, 2026-11-30 — คลิปตัวอย่าง "ไม่มีทางลัด" (จนสู่ CEO, 30 วิ, ไม่มีเสียงพูด), 2026-11-30 — ตั้งค่าสกิลและ Graphify, 2026-11-30 — ติดตั้งเครื่องมือทำคลิป, 2026-12-01 — Character director (agent + automated pose checker), 2026-12-01 — rea-video + reanimate, ref นายจ๋อง, our "ink" character style, 2026-12-01 — Visual engine upgrade (shared engine) + One Bottle emergency/hospital/ending, 30 s test, 2026-12-01 — คลังเสียง sfxlib + ซาวด์ v2 ของ "ไม่มีทางลัด" (+6 more)

### Community 4 - "tts.py"
Cohesion: 0.07
Nodes (30): info(), main(), worker(), browser_args(), ffmpeg(), is_3d(), page_url(), pip() (+22 more)

### Community 5 - "Mix"
Cohesion: 0.10
Nodes (8): _bp(), decode(), _hp(), load_sfx(), _lp(), Mix, pluck(), _pitch()

### Community 6 - "film.js"
Cohesion: 0.13
Nodes (20): C, cam(), CEO, CITY, desk(), draw(), flash(), laptop() (+12 more)

### Community 7 - "core.js"
Cohesion: 0.11
Nodes (18): blit(), camT(), clamp(), clr(), comp(), ctx, ease(), easeIO() (+10 more)

### Community 8 - "actions.js"
Cohesion: 0.09
Nodes (13): 1. Research summary (sources at the end), 2. Rules the director enforces (`director.py`), 3. Fixes that are now part of the engine, 4. How to use, Character direction: how our characters move and what they must never do, actCrouch(), actDrink(), actKneel() (+5 more)

### Community 10 - "pose.js"
Cohesion: 0.16
Nodes (11): e2wB(), h2wB(), handTo(), lapHands(), leanToReach(), rig2w(), SHOULDER, sitBlend() (+3 more)

### Community 11 - "style_ink.js"
Cohesion: 0.17
Nodes (17): otsShoulder(), drawInkPerson(), GRIT, inkHair(), inkHelmet(), inkHelmetOver(), inkLimb(), inkMarks() (+9 more)

### Community 13 - "camera.js"
Cohesion: 0.25
Nodes (7): camLerp(), ots(), pushIn(), shot(), SIZES, subj(), track()

### Community 15 - "audio_mix_v2.py"
Cohesion: 0.15
Nodes (14): file_sfx(), note(), pad(), bass(), loop(), note(), pad(), play() (+6 more)

### Community 17 - "water/film.js"
Cohesion: 0.07
Nodes (44): bedBack(), bedFront(), bike(), BIRD, C, cart(), corridor(), dark() (+36 more)

### Community 19 - "chars.js"
Cohesion: 0.20
Nodes (9): actor(), drawPerson(), FRIEND, GUEST_A, GUEST_B, HERO, personRim(), STRANGER (+1 more)

### Community 21 - "shared/props.js"
Cohesion: 0.28
Nodes (5): bottle(), drawHeld(), holdFrame(), propBottle(), propPhone()

### Community 22 - "motion.js"
Cohesion: 0.28
Nodes (3): makeWalk(), pathFn(), ramp()

### Community 23 - "Visual QA —"
Cohesion: 0.22
Nodes (8): Character scale consistency (scale changes inside one shot), Flicker (luma jump > 14 away from cuts), Foot skate (planted foot moving > 3 px/frame), Framing / crop, Hand/prop contact (> 6 px apart), IK reach (arm locked straight, > 8 rig units past reach), Subtitles, Visual QA —

### Community 24 - "Stickman visual engine"
Cohesion: 0.33
Nodes (5): Build, Delivery, Make a film, QA (mandatory before calling a change done), Stickman visual engine

### Community 25 - "TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569"
Cohesion: 0.33
Nodes (5): Fact bank, TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569, ขั้น 1: ถอดสูตร (ยอดวิวสูง แนวเรื่องเล่า/หนังสั้นสะเทือนใจ), ขั้น 2: ช่องว่าง, ขั้น 3: 5 หัวข้อ

### Community 31 - "ขอให้ช่วยตรวจหนังสั้น "น้ำเปล่าขวดเดียว" (One Bottle of Water)"
Cohesion: 0.29
Nodes (6): ขอให้ช่วยตรวจหนังสั้น "น้ำเปล่าขวดเดียว" (One Bottle of Water), คำถามเพิ่มรอบนี้, ช่วยตรวจ 5 เรื่องนี้ ให้คะแนน /10 พร้อมจุดที่ควรแก้, บทพูดทั้งหมด (เวลา | ตัวละคร | ไทย | อังกฤษ), สิ่งที่แก้ในเวอร์ชัน 2 (ช่วยตรวจว่าดีขึ้นจริงไหม), เรื่องย่อ

### Community 34 - "rig.js"
Cohesion: 0.83
Nodes (3): BEHIND(), drawPerson(), shade()

### Community 38 - "Character director — water 110.0–170.0s (1800 frames)"
Cohesion: 0.11
Nodes (18): ✓ [!!!] arm_face: แขน/มือพาดผ่านหน้า / arm crosses the face, ✓ [!!!] arm_hidden: แขนหายไปทั้งแขน (วาดไว้หลังลำตัวแล้วถูกบัง) / an arm hidden behind the torso, ✓ [!!] arm_locked: แขนตึงเป็นไม้ (เอื้อมเกินความยาวแขน) / locked straight arm, ✗ [!!!] balance: ยืนเสียสมดุล (ศูนย์ถ่วงไม่อยู่เหนือเท้า) / standing off-balance, Character director — water 113.0–168.0s (1650 frames), ✗ [!!] elbow_closed: ศอกพับเกินสรีระ (< 30°) / elbow over-flexed, ✓ [!!!] float: เท้าลอยจากพื้นทั้งสองข้าง (ไม่ได้เดิน/นั่ง) / both feet off the floor, ✓ [!] frozen: นิ่งเหมือนรูปปั้นเกิน 3 วิ / frozen like a statue > 3 s (+10 more)

### Community 40 - "director.py"
Cohesion: 0.19
Nodes (12): analyse(), has(), ik(), inner(), main(), ranges(), seg_circle(), ff() (+4 more)

## Knowledge Gaps
- **1 isolated node(s):** `STICKMAN_SCRIPTS`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 277 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ffmpeg()` connect `tts.py` to `Mix`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `STICKMAN_SCRIPTS` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Work log` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `tts.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06817513958272113 - nodes in this community are weakly interconnected._
- **Should `Mix` be split into smaller, more focused modules?**
  _Cohesion score 0.09929078014184398 - nodes in this community are weakly interconnected._
- **Should `film.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Should `core.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._