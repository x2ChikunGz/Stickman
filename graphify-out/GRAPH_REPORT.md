# Graph Report - Stickman  (2026-11-30)

## Corpus Check
- 5 files · ~767 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 28 nodes · 29 edges · 7 communities (2 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `79b565ba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Facts
- CLAUDE.md
- Work log
- README.md
- json
- get

## God Nodes (most connected - your core abstractions)
1. `get()` - 5 edges
2. `Facts` - 5 edges
3. `Work log` - 4 edges
4. `fetch()` - 3 edges
5. `search()` - 3 edges
6. `Search and download sound effects from Openverse (no API key needed).…` - 1 edges
7. `Setup` - 1 edges
8. `Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin)` - 1 edges
9. `Network gotchas` - 1 edges
10. `User preferences` - 1 edges

## Surprising Connections (you probably didn't know these)
- `get()` --calls--> `fetch()`  [EXTRACTED]
  tools/openverse_sfx.py → tools/openverse_sfx.py  _Bridges community 5 → community 6_

## Import Cycles
- None detected.

## Communities (7 total, 5 thin omitted)

### Community 0 - "Facts"
Cohesion: 0.33
Nodes (5): Facts, Network gotchas, Setup, Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin), User preferences

### Community 2 - "Work log"
Cohesion: 0.40
Nodes (4): 2026-11-30 — Openverse SFX, 2026-11-30 — ตั้งค่าสกิลและ Graphify, 2026-11-30 — ติดตั้งเครื่องมือทำคลิป, Work log

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `get()` connect `get` to `openverse_sfx.py`, `json`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._