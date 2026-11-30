## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Memory workflow (บังคับทุกงาน)

**ก่อนเริ่มงานทุกครั้ง:**
1. อ่าน `memory/facts.md` และ `memory/log.md` (อย่างน้อย 5 รายการบนสุด)
2. ถ้ามี `graphify-out/graph.json` ให้รัน `graphify query "<หัวข้องาน>"` เพื่อดึงบริบทที่เกี่ยวข้อง

**ทุกครั้งที่ดึงข้อมูลมาได้ หรือจบงาน:**
1. เพิ่มรายการใหม่ไว้บนสุดของ `memory/log.md`: วันที่ หัวข้อ สิ่งที่ทำ ผลลัพธ์ ไฟล์ที่เกี่ยวข้อง สิ่งที่ค้าง
2. ถ้าได้ข้อเท็จจริง ความชอบของผู้ใช้ หรือการตัดสินใจที่ใช้ซ้ำได้ ให้อัปเดต `memory/facts.md`
3. รัน `graphify update .` เพื่ออัปเดตกราฟ
4. commit และ push `memory/` กับ `graphify-out/` เพื่อไม่ให้ความจำหายเมื่อเซสชันจบ
