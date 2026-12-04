# Facts

## Setup
- สกิลวิดีโอ: directing-stickman-videos, stickman, cartoon-3d-short ติดตั้งผ่าน `.claude/hooks/install-skills.sh` ตอนเริ่มเซสชัน
- Graphify (`graphifyy` บน PyPI) เป็นสมองหลัก ความจำอยู่ใน `memory/`
- Branch หลักของ repo: `claude/charming-edison-n0hu6z`

## Engine (ใช้อันนี้ทำหนังทุกเรื่อง)
- เอนจินอยู่ในรีโป: engine/vendor/stickman (ต้นฉบับ MIT) + engine/shared (rig/pose/actions/camera/environment/props/qa) อ่าน engine/README.md
- build: `tools/build_film.sh <film> [--shots N..] --jobs 4` · QA: `tools/qa_film.sh <film> <mp4> --from --to --motion a:b --times ... --subs subs/x.ass` ต้องดูชีตเองทุกครั้ง
- ฟิล์มใหม่: index.html โหลด vendor → shared → ไฟล์ของฟิล์ม (ดู films/water/index.html) · เรียก qaCam(cam) ต้น draw
- กฎผู้ใช้: งานภาพห้ามอ้างว่าผ่านถ้าไม่ได้เรนเดอร์+ดูภาพจริง · เทสให้เรนเดอร์สั้น (~30 วิ) ไม่ต้องเต็มเรื่องถ้าไม่สั่ง

- หลังเรนเดอร์ทุกครั้งให้ agent `visual-reviewer` ตรวจภาพจริง (เช็กลิสต์ที่ผู้ใช้เน้น + บั๊กที่ค้างอยู่ใน .claude/agents/visual-reviewer.md) ก่อนรายงานว่าแก้แล้ว
- ตรวจท่าตัวละครก่อนเรนเดอร์ทุกครั้ง: `python3 engine/shared/director.py films/<f> --from --to` หรือ agent `character-director` (กฎใน engine/CHARACTER_DIRECTION.md)

## Tools (ติดตั้งผ่าน install-skills.sh, อยู่ใน ~/.local/bin)
- agent-reach 1.6.1: อ่าน YouTube/Reddit/X/GitHub/เว็บ (ห้ามลงจาก PyPI ใช้ GitHub release เท่านั้น)
- yt-dlp: ดาวน์โหลดวิดีโอ/เสียง
- whisperx (Python 3.12, CPU เท่านั้น ไม่มี GPU): ถอดเสียง ใช้ `--model large-v3-turbo --device cpu --compute_type int8 --language th --no_align` (ไทยไม่มีโมเดล align ค่าเริ่มต้น ไม่ใส่ --no_align จะ error)
- ฟอนต์ไทย: Sarabun, Kanit, Prompt ใน ~/.local/share/fonts
- สกิล unslop-ui (แก้ UI ให้ไม่ดู AI) และ unslop-writing (แก้สำนวนเขียนให้ไม่ดู AI)

- Openverse SFX: `python3 tools/openverse_sfx.py search "<english>" --max-sec 3 --license cc0,by` แล้ว `get <id> --out <dir>/sfx --name x` (เขียน CREDITS.md ให้เอง) สกิล `openverse-sfx` อยู่ใน repo ไม่ต้องใช้คีย์ แต่โดน rate limit ง่าย (สคริปต์รอแล้วลองใหม่ให้)

- earshot 1.0 (+listen extra, CPU): `earshot describe/match/rank/critique <file>` ให้ "ฟัง" เสียงแทนเรา (ทดสอบแล้ว: applause → Applause 0.89), `earshot make "<คำอธิบาย>"` สร้างเสียง. สกิล earshot, real-sound (ซาวด์ดีไซน์จากเสียงจริงมีไลเซนส์), real-sfx (ต้องมีคลังเสียง ตอนนี้มีแค่ uisfx 78 เสียง)
- Freesound API: คีย์เก็บใน network secrets ของ environment (proxy ใส่ header `Authorization: Token` ให้เอง ไม่มี env var) ใช้ `python3 tools/freesound_sfx.py search "<english>" --max-sec 3 [--license cc0|by|any]` แล้ว `get <id> --out <dir>/sfx --name x` (HQ mp3 + CREDITS.md)

- sfxlib/: คลังเสียงหลักของ real-sfx (สร้าง/ขยายด้วย `python3 tools/build_sfxlib.py sfxlib`, แก้ PLAN ในไฟล์เพื่อเพิ่มหมวด)
- เวิร์กโฟลว์เสียง: ทำมิกซ์ → `earshot critique film.mp4` → แก้ตาม FIX FIRST → critique ซ้ำ (เป้า: 23/23, -14 LUFS สำหรับเว็บ)

- ElevenLabs = connector ของ claude.ai (ผู้ใช้เชื่อมแล้ว 1 ธ.ค. 69) ไม่ใช่คีย์ API: `mcp__ElevenLabs__creative_generate_speech` model `eleven_v4` + แท็กอารมณ์ · แผนฟรี 10,000 เครดิต/เดือน (~2 เครดิต/ตัวอักษร/เทค, default 2 เทค) · ลิงก์ไฟล์เสียงหมดอายุ ต้องโหลดทันที · เสียงไทยที่ใช้: ต้น=Thanid 3SQTl9c6zS9vh1r8maCI, ยาย=Nareerat kaCz8AzxvIHdlX86sst4 (+[elderly voice]), เบิร์ด=Dota Pongg aeQpqR2inA7xTR7jJGsp, ยาม=Kirin uI1epevl1X6hqrxEciKt
- ผู้ใช้ไม่ต้องการกรอกคีย์ผ่านฟอร์ม request_credential สำหรับ ElevenLabs (ปฏิเสธ) → ใช้ connector
- ซับไทย+อังกฤษ: ล่างกลาง ไทยบน (ใหญ่ ขาว) อังกฤษล่าง (เล็ก ครีม) ≤2 บรรทัด/ภาษา เบิร์นด้วย ffmpeg `ass=` + ส่ง .srt แยก (ต้นแบบ films/water/timeline.py)
- เพลงประกอบจริง: Freesound CC0 (ค้น `--max-sec 180 --sort rating`) แล้ว `earshot rank "<อารมณ์>" music/*.mp3` เลือก
- unslop-writing ใช้ตรวจบท/ข้อความทุกครั้งในขั้น critic ของ story-engine

- rea-video (`rea-video survey|decompose <mp4> -o out/x --lang en`) และ reanimate (สกิล, bun) ติดตั้งแล้ว ใช้แกะคลิปอ้างอิง ต้องมีไฟล์วิดีโอในเครื่อง
- สไตล์ตัวละครของช่อง = ink (engine/STYLE_INK.md) ได้แรงบันดาลใจจากนายจ๋อง แต่หน้า/ผม/สี/ฟอนต์เป็นของเราเอง ห้ามลอก

## Network gotchas
- edge-tts ใช้ไม่ได้ (speech.platform.bing.com ถูก proxy บล็อก)
- github.com/raw ถูกบล็อก 403 → ใช้ cdn.jsdelivr.net/gh/... แทน
- apt ใช้ไม่ได้
- ดาวน์โหลดวิดีโอ YouTube จากเครื่องนี้ไม่ได้ (โดนเช็กบอท) ห้ามพยายามเลี่ยง → ขอให้ผู้ใช้อัปโหลดไฟล์ หรือใช้ภาพปก i.ytimg.com

## User preferences
- ชอบให้รีเสิร์จ → วางแผน → ลงมือทำ ตามลำดับ
- คลิปแนว motivation/จนสู่รวย ไม่มีเสียงพูด เน้นเสียงเอฟเฟค+ดนตรีเล่าอารมณ์
- อยากให้เรื่องเกิดในประเทศไทยถ้าเป็นไปได้ · คลิปยาวได้ ความยาวตามสตอรี่ · ตัวละครพากย์ไทย + ซับไทย/อังกฤษ
- ผู้ใช้สั่ง "ทำออกมาเลย" = ไม่ต้องรอให้เลือกหัวข้อ/อนุมัติบท
- สื่อสารภาษาไทย
