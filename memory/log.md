# Work log

## 2026-12-01 — ติดตั้ง earshot, real-sound, real-sfx, Freesound
- earshot CLI + listen (torch CPU) ฟังเสียงได้จริง; สกิล earshot/real-sound/real-sfx ใน ~/.claude/skills (ติดตั้งซ้ำผ่าน install-skills.sh)
- ผู้ใช้ใส่คีย์ Freesound ผ่าน request_credential แล้ว ทดสอบค้น/โหลดได้; เพิ่ม tools/freesound_sfx.py
- ค้าง: real-sfx ยังไม่มีคลังเสียงหลัก (สร้างจาก Freesound ได้ถ้าต้องการ)

## 2026-11-30 — คลิปตัวอย่าง "ไม่มีทางลัด" (จนสู่ CEO, 30 วิ, ไม่มีเสียงพูด)
- รีเสิร์จ YouTube ผ่าน agent-reach: คลิปไวรัลแนวนี้ (2.3M/457K วิว) ใช้โครง flash-forward hook → ย้อนเวลา → ลำบาก 3 จังหวะ → จุดต่ำสุดเงียบ → ประกาย → มอนทาจเร่ง → ไคลแมกซ์ → ตอนจบสะท้อนฉากแรก
- ทำด้วยสกิล stickman (2D, 1920x1080) ไฟล์: films/ceo/film.js, audio_mix.py (ดนตรีโค้ดเปลี่ยนอารมณ์ตามช่วง), sfx/ (Openverse CC0: typing, applause, thump)
- ผล: films/ceo/no-shortcut.mp4, -17.1 LUFS, audit เหลือแค่ pop ที่ตั้งใจ (แฟลช/สาดน้ำ/สลับวันคืน)
- บทเรียน: build.py --out ต้องใช้ path แบบ absolute; กล้องตามคนเดินเร็ว >~350px/s ทำให้ฉากหลังกระตุก
- ค้าง: ผู้ใช้ยังไม่ได้ฟีดแบ็ก, ยังไม่มีเวอร์ชันแนวตั้ง 9:16

## 2026-11-30 — Openverse SFX
- สร้าง tools/openverse_sfx.py (search/get + CREDITS.md อัตโนมัติ, retry เมื่อ 429) และสกิล .claude/skills/openverse-sfx
- ทดสอบ: ค้น "cartoon pop" ได้ 53 ผล ดาวน์โหลด CC0 สำเร็จ
- หมายเหตุ: คีย์เวิร์ดต้องเป็นภาษาอังกฤษ

## 2026-11-30 — ติดตั้งเครื่องมือทำคลิป
- ติดตั้ง Agent-Reach, yt-dlp, WhisperX (ทดสอบรันได้บน CPU), สกิล unslop-ui + unslop-writing, ฟอนต์ไทย 5 ตัว
- edge-tts ลองแล้วเชื่อมต่อไม่ได้ ถอนออก
- ไฟล์: .claude/hooks/install-skills.sh, memory/facts.md
- ค้าง: ยังไม่มี TTS ภาษาไทยที่ใช้ได้ในเครื่องนี้

## 2026-11-30 — ตั้งค่าสกิลและ Graphify
- ติดตั้งสกิลวิดีโอ stickman 3 ตัวผ่าน SessionStart hook (ไม่ commit ไฟล์สกิลเพราะใหญ่ ~600MB)
- ติดตั้ง Graphify แบบ project-scoped และตั้งกฎอ่าน/บันทึกความจำใน CLAUDE.md
