# Work log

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
