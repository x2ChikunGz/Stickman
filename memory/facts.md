# Facts

## Setup
- สกิลวิดีโอ: directing-stickman-videos, stickman, cartoon-3d-short ติดตั้งผ่าน `.claude/hooks/install-skills.sh` ตอนเริ่มเซสชัน
- Graphify (`graphifyy` บน PyPI) เป็นสมองหลัก ความจำอยู่ใน `memory/`
- Branch หลักของ repo: `claude/charming-edison-n0hu6z`

## Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin)
- agent-reach 1.6.1: อ่าน YouTube/Reddit/X/GitHub/เว็บ (ห้ามลงจาก PyPI ใช้ GitHub release เท่านั้น)
- yt-dlp: ดาวน์โหลดวิดีโอ/เสียง
- whisperx (Python 3.12, CPU เท่านั้น ไม่มี GPU): ถอดเสียง+จับเวลาคำ ใช้ `--device cpu --compute_type int8 --language th`
- ฟอนต์ไทย: Sarabun, Kanit, Prompt ใน ~/.local/share/fonts
- สกิล unslop-ui (แก้ UI ให้ไม่ดู AI) และ unslop-writing (แก้สำนวนเขียนให้ไม่ดู AI)

- Openverse SFX: `python3 tools/openverse_sfx.py search "<english>" --max-sec 3 --license cc0,by` แล้ว `get <id> --out <dir>/sfx --name x` (เขียน CREDITS.md ให้เอง) สกิล `openverse-sfx` อยู่ใน repo ไม่ต้องใช้คีย์ แต่โดน rate limit ง่าย (สคริปต์รอแล้วลองใหม่ให้)

- earshot 1.0 (+listen extra, CPU): `earshot describe/match/rank/critique <file>` ให้ "ฟัง" เสียงแทนเรา (ทดสอบแล้ว: applause → Applause 0.89), `earshot make "<คำอธิบาย>"` สร้างเสียง. สกิล earshot, real-sound (ซาวด์ดีไซน์จากเสียงจริงมีไลเซนส์), real-sfx (ต้องมีคลังเสียง ตอนนี้มีแค่ uisfx 78 เสียง)
- Freesound API: คีย์เก็บใน network secrets ของ environment (proxy ใส่ header `Authorization: Token` ให้เอง ไม่มี env var) ใช้ `python3 tools/freesound_sfx.py search "<english>" --max-sec 3 [--license cc0|by|any]` แล้ว `get <id> --out <dir>/sfx --name x` (HQ mp3 + CREDITS.md)

- sfxlib/: คลังเสียงหลักของ real-sfx (สร้าง/ขยายด้วย `python3 tools/build_sfxlib.py sfxlib`, แก้ PLAN ในไฟล์เพื่อเพิ่มหมวด)
- เวิร์กโฟลว์เสียง: ทำมิกซ์ → `earshot critique film.mp4` → แก้ตาม FIX FIRST → critique ซ้ำ (เป้า: 23/23, -14 LUFS สำหรับเว็บ)

## Network gotchas
- edge-tts ใช้ไม่ได้ (speech.platform.bing.com ถูก proxy บล็อก)
- github.com/raw ถูกบล็อก 403 → ใช้ cdn.jsdelivr.net/gh/... แทน
- apt ใช้ไม่ได้

## User preferences
- ชอบให้รีเสิร์จ → วางแผน → ลงมือทำ ตามลำดับ
- คลิปแนว motivation/จนสู่รวย ไม่มีเสียงพูด เน้นเสียงเอฟเฟค+ดนตรีเล่าอารมณ์
- สื่อสารภาษาไทย
