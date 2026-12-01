# Graph Report - Stickman  (2026-12-01)

## Corpus Check
- 39 files · ~12,369 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 29 file(s) not represented in the graph (top: .npy 23, (none) 2, .srt 2)

## Summary
- 364 nodes · 467 edges · 30 communities (13 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.53)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0ad1f1a8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Facts
- CLAUDE.md
- Work log
- README.md
- openverse_sfx.py
- core.js
- film.js
- props.js
- cafe.js
- chars.js
- motion.js
- audio_mix_v2.py
- water/film.js
- water/core.js
- water/props.js
- water/sets/cafe.js
- water/chars.js
- water/motion.js
- TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569
- lines.js

## God Nodes (most connected - your core abstractions)
1. `draw()` - 25 edges
2. `draw()` - 11 edges
3. `Work log` - 9 edges
4. `hangout()` - 9 edges
5. `clamp()` - 5 edges
6. `fetch()` - 5 edges
7. `get()` - 5 edges
8. `get()` - 5 edges
9. `clamp()` - 5 edges
10. `Facts` - 5 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (30 total, 17 thin omitted)

### Community 0 - "Facts"
Cohesion: 0.33
Nodes (5): Facts, Network gotchas, Setup, Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin), User preferences

### Community 2 - "Work log"
Cohesion: 0.20
Nodes (9): 2026-11-30 — Openverse SFX, 2026-11-30 — คลิปตัวอย่าง "ไม่มีทางลัด" (จนสู่ CEO, 30 วิ, ไม่มีเสียงพูด), 2026-11-30 — ตั้งค่าสกิลและ Graphify, 2026-11-30 — ติดตั้งเครื่องมือทำคลิป, 2026-12-01 — คลังเสียง sfxlib + ซาวด์ v2 ของ "ไม่มีทางลัด", 2026-12-01 — คลิปยาว "น้ำเปล่าขวดเดียว" (2:58, พากย์ไทย ElevenLabs + ซับไทย/อังกฤษ) — branch test/story-engine, 2026-12-01 — ติดตั้ง earshot, real-sound, real-sfx, Freesound, 2026-12-01 — สกิล story-engine (หาหัวข้อ/บทสตอรี่/ตรวจบท) — branch test/story-engine (+1 more)

### Community 4 - "openverse_sfx.py"
Cohesion: 0.12
Nodes (9): make_final.sh script, dur(), fetch(), fetch(), get(), search(), fetch(), get() (+1 more)

### Community 5 - "core.js"
Cohesion: 0.11
Nodes (18): blit(), camT(), clamp(), clr(), comp(), ctx, ease(), easeIO() (+10 more)

### Community 6 - "film.js"
Cohesion: 0.13
Nodes (20): C, cam(), CEO, CITY, desk(), draw(), flash(), laptop() (+12 more)

### Community 9 - "chars.js"
Cohesion: 0.20
Nodes (9): actor(), drawPerson(), FRIEND, GUEST_A, GUEST_B, HERO, personRim(), STRANGER (+1 more)

### Community 11 - "motion.js"
Cohesion: 0.28
Nodes (3): makeWalk(), pathFn(), ramp()

### Community 15 - "audio_mix_v2.py"
Cohesion: 0.15
Nodes (14): file_sfx(), note(), pad(), bass(), loop(), note(), pad(), play() (+6 more)

### Community 17 - "water/film.js"
Cohesion: 0.07
Nodes (45): bedBack(), bedFront(), bike(), BIRD, bottle(), C, cart(), corridor() (+37 more)

### Community 18 - "water/core.js"
Cohesion: 0.11
Nodes (18): blit(), camT(), clamp(), clr(), comp(), ctx, ease(), easeIO() (+10 more)

### Community 21 - "water/chars.js"
Cohesion: 0.20
Nodes (9): actor(), drawPerson(), FRIEND, GUEST_A, GUEST_B, HERO, personRim(), STRANGER (+1 more)

### Community 23 - "water/motion.js"
Cohesion: 0.28
Nodes (3): makeWalk(), pathFn(), ramp()

### Community 25 - "TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569"
Cohesion: 0.33
Nodes (5): Fact bank, TOPIC — โหมด topic (story-engine) · 1 ธ.ค. 2569, ขั้น 1: ถอดสูตร (ยอดวิวสูง แนวเรื่องเล่า/หนังสั้นสะเทือนใจ), ขั้น 2: ช่องว่าง, ขั้น 3: 5 หัวข้อ

## Knowledge Gaps
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `openverse_sfx.py` be split into smaller, more focused modules?**
  _Cohesion score 0.11742424242424243 - nodes in this community are weakly interconnected._
- **Should `core.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._
- **Should `film.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Should `props.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `audio_mix_v2.py` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Should `water/film.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06887755102040816 - nodes in this community are weakly interconnected._
- **Should `water/core.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._