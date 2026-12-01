# Graph Report - Stickman  (2026-12-01)

## Corpus Check
- 21 files · ~6,830 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .npy 11, (none) 2, .csv 1)

## Summary
- 185 nodes · 239 edges · 17 communities (8 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ca8dae03`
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

## God Nodes (most connected - your core abstractions)
1. `draw()` - 11 edges
2. `Work log` - 7 edges
3. `Facts` - 5 edges
4. `fetch()` - 5 edges
5. `get()` - 5 edges
6. `get()` - 5 edges
7. `clamp()` - 5 edges
8. `play()` - 4 edges
9. `layer()` - 4 edges
10. `snd()` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (17 total, 9 thin omitted)

### Community 0 - "Facts"
Cohesion: 0.33
Nodes (5): Facts, Network gotchas, Setup, Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin), User preferences

### Community 2 - "Work log"
Cohesion: 0.25
Nodes (7): 2026-11-30 — Openverse SFX, 2026-11-30 — คลิปตัวอย่าง "ไม่มีทางลัด" (จนสู่ CEO, 30 วิ, ไม่มีเสียงพูด), 2026-11-30 — ตั้งค่าสกิลและ Graphify, 2026-11-30 — ติดตั้งเครื่องมือทำคลิป, 2026-12-01 — คลังเสียง sfxlib + ซาวด์ v2 ของ "ไม่มีทางลัด", 2026-12-01 — ติดตั้ง earshot, real-sound, real-sfx, Freesound, Work log

### Community 4 - "openverse_sfx.py"
Cohesion: 0.19
Nodes (7): fetch(), fetch(), get(), search(), fetch(), get(), search()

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
Cohesion: 0.20
Nodes (10): file_sfx(), note(), pad(), bass(), loop(), note(), pad(), play() (+2 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `core.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._
- **Should `film.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Should `props.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._