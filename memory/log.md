# Work log

## 2026-12-02 — visual-reviewer agent
- .claude/agents/visual-reviewer.md: final QA gate (read-only): runs director.py + qa.py, looks at contact/motion/before-after frames, checklist of everything the user stressed + known open defects; Thai report
- director: hand_in_body allows lap hands when seated (y > 160)

## 2026-12-02 — Fix regression from director pass + 10 s test
- User: "after" looked worse (one arm missing, stiff). Cause: far arm drawn behind the opaque ink torso = invisible arm; kneel started only after the run ended (dead stop)
- Fix: lapHands puts both hands on the knees in front (no behind); Yai bed hands same; kneel starts on the last step (115.95) and blends 116.0-116.25; director gained rule arm_hidden (!!!)
- Lesson: a checker passing is not proof — always look at the frames; never hide a limb to satisfy a rule
- Test: films/water/test/test10-master.mp4 / -delivery.mp4 (shots 8,10,12 re-rendered), sheet qa/test10_motion.jpg

## 2026-12-01 — Character director (agent + automated pose checker)
- Research (body mechanics, joint ROM, blink rates) → engine/CHARACTER_DIRECTION.md (rules with numbers + sources)
- engine/shared/report_ext.js (richer per-frame report), engine/shared/director.py (16 rules: knee_backward, arm_face, balance, float, elbow/knee closed, arm_locked, hand_in_body, neck, spine, pop, frozen, stare, gaze_back, twin), .claude/agents/character-director.md
- Engine fixes: mixPose (crossfade actions), lapHands (+far arm behind), actDrink (open elbow, head tips back), auto act tags in sit/crouch/kneel/drink
- water 110–170s: fixed float + pops + lean-before-kneel (emergency), hands buried in shirt (hospital, ending), drink elbow; examples in films/water/qa/director/example1-3.jpg (stills only, no video render)
- Still open (director): guard off-balance 110–113 (keys reach), ton 121.0 balance, elbow <30° for 3 frames at reach/drink starts, fridge pops 123.7/125.5 (shot 9), no-blink > 6 s in several holds; director uses base-rig offsets (ink style shoulders/hips differ slightly)

## 2026-12-01 — rea-video + reanimate, ref นายจ๋อง, our "ink" character style
- Installed rea-video (CLI via uv py3.12 + skill) and reanimate (skill + bun deps + chromium headless shell); persisted in .claude/hooks/install-skills.sh
- นายจ๋อง = YouTube channel UCsMCNQZp2Sxht7cBuxzzXuA; search finds 1 public video (r4uM3eFLxng, 429K views). Video download blocked (YouTube bot check) → analysed the public thumbnail only; did not try to bypass the bot check
- Style read-out + our rules: engine/STYLE_INK.md. New engine/shared/style_ink.js (opt-in style:'ink'): big pale inked head, hair presets, shirt torso + stick limbs, mitten hands, comic marks, ink helmet, grit texture, ink edges, OTS for ink
- water: INK_STYLE flag in film.js switches all 4 characters; stills checked (mirrored fringe bug fixed)
- Pending: run rea-video/reanimate on a real reference clip when the user uploads one

## 2026-12-01 — Visual engine upgrade (shared engine) + One Bottle emergency/hospital/ending, 30 s test
- New repo-local engine: engine/vendor/stickman (upstream MIT engine+scripts+sfx, builds no longer need ~/.claude/skills) + engine/shared:
  rig.js (p.behind arm layering, p.kneeDir per-knee, p.turn 3/4), pose.js (soft reach, leanToReach, sit/crouch/kneel/lying, feetShadow),
  actions.js (beat = anticipation/action/follow-through/settle; idle listen speak look turn react knock give pickUp sit stand crouch kneel help reach drink run stop),
  camera.js (shot sizes EWS..ECU, high/low, ots, track, pushIn, schedule, qaCam), environment.js (LIGHT presets, grade, dof, materials), props.js (drawHeld on forearm, phone/bottle/coins), qa.py
- films/water + films/ceo now load the shared engine (copies removed). ceo verified pixel-identical (PSNR inf) on stills and on a rebuilt shot.
- tools/build_film.sh, tools/qa_film.sh, engine/README.md (deps + build + QA + delivery rules)
- water: emergency rebuilt with actions (freeze → actReact → recognition look → anticipation dip → actRun → actStop → actKneel → actHelp shake, phone via drawHeld); flashes cut to 15–30%
  hospital hands reach each other's actual hand (contact 9px), ending uses actDrink/actListen/actSpeak + laugh; subtitles moved inside 90% title-safe (TH MarginV 160, EN 112, forced top 64)
- QA (rendered, 98–168s): reach pass except fridge ton.r (shot 9 not re-rendered, code fixed), contacts ≤9px, no foot skate, no flicker outside cuts, subtitles safe + no face under subs
- Test: films/water/test/test30-master.mp4 (1920x1080 30fps) + test30-delivery.mp4; only shots 7,8,10,12 re-rendered (others are v2 renders)
- Left: shots 1-6, 9, 11 not re-rendered with the new engine; Yai's hair touches frame top at 2:26; full 3/4 body turn (torso) not implemented, only head

## 2026-12-01 — "น้ำเปล่าขวดเดียว" v2: อัปเกรดภาพ (ตามรีวิวจาก ChatGPT)
- โครงใหม่ films/water/acting.js: cov() แบ่งช็อตเป็นหลายมุมตามเวลา (wide/MCU/CU/insert/OTS), otsShoulder() ไหล่ฉากหน้าเบลอ, sitPose/crouchPose/stance (ขา-เข่า-สะโพกผ่าน IK จริง), toRig/h2wB (มือถึงจุดในโลกแม้ตัวเอน), seatChair, doorShaft, ฉากหน้า parallax + reflect พื้น
- ฉากยายล้มทำใหม่ (1:53–2:01 ไม่ใช่ 1:16 ตามที่รีวิวเขียน): ยายนอนราบติดพื้น+เงา, ต้นชะงัก (ซูม CU) → anticipation → วิ่ง → ย่อตัวลงจับไหล่ + โทร 1669 (ย้ายบท ton8 ไป 116.6)
- โรงพยาบาล: ต้นนั่งเก้าอี้ข้างเตียง มือสองคนแตะกันจริง (contact audit ผ่านหลังจบท่าเอื้อม) · ตอนจบนั่งเก้าอี้ ต้นขาขนานพื้น น้ำหนักลงที่นั่ง
- บทเรียน: layer() ล้าง canvas ทุกครั้ง ห้ามเรียกซ้ำกับชื่อที่วาดไปแล้ว (ฉากหลังหาย); helmet ต้องหมุนตาม bend; มือพักที่ไกลกว่า ~200 rig unit = แขนยืดตรง (audit out of reach)
- QA: films/water/qa/before_after.jpg, motion_collapse.jpg, motion_hands.jpg · earshot 21/23 launch-grade -15.1 LUFS
- เหลือ: ต้นเอื้อมแขนข้างไกลตัดหน้าตัวเองในฉากโรงพยาบาล; เตือน hand jump ตรงจุดตัดมุมกล้อง (คาดไว้ เพราะเป็นคัท)

## 2026-12-01 — คลิปยาว "น้ำเปล่าขวดเดียว" (2:58, พากย์ไทย ElevenLabs + ซับไทย/อังกฤษ) — branch test/story-engine
- โหมด topic (story-engine): ถอดสูตรหนังโฆษณาซึ้งไทย (AIS สับปะรด 122M, Krungthai โอเลี้ยง 33M, ไทยประกันชีวิต 7M) + stickman ยาว (Nobody Gets In 4.9M) → 5 หัวข้อใน films/water/TOPIC.md เลือก "ไรเดอร์ส่งน้ำขวดเดียวให้ยายห้อง 1204 ทุกตีสอง"
- ข้อเท็จจริงปิดเรื่อง: ผู้สูงอายุไทยอยู่ลำพัง 12.9% (สสช. 2567) ≈ 1 ใน 8; 1669 สายด่วนฉุกเฉิน
- ElevenLabs: ผู้ใช้ไม่กรอกคีย์ แต่เชื่อม connector แล้ว → eleven_v4, 4 ตัวละคร, ทั้งเรื่องใช้ ~2,450 เครดิต (เหลือ ~7,500/10,000)
- ซับ: รีเสิร์ช Netflix guide + งานวิจัย eye-tracking → ล่างกลาง ไทยบน อังกฤษล่าง, forced narrative ขึ้นบนจอ (ชนกันถ้าไว้ล่าง)
- ไฟล์: films/water/{film.js,timeline.py,audio_mix.py,make_final.sh,vo/split.py,subs/*.srt}, ผล one-bottle.mp4
- earshot: v แรก 17/23 → master ใหม่ (compressor+loudnorm -12.5+limiter .70, ลดเสียงมอไซค์ฉากเร่ง) = launch-grade 22/23, -15 LUFS, realness 0.95
- บั๊กที่เจอ: bed() วนไม่จบถ้าเหลือเวลา <0.3s; np.convolve หน้าต่างยาวช้ามาก → ใช้ cumsum; ซับ EN สองชุดชนกัน
- audit: มือเอื้อมเกิน (ท่าขี่มอไซค์/โรงพยาบาล), pop ส่วนใหญ่เป็นไฟกระพริบ/แฟลชที่ตั้งใจ
- ค้าง: ผู้ใช้ยังไม่ได้ฟีดแบ็ก; ยังไม่มีเวอร์ชัน 9:16; ไลเซนส์เพลง/เสียงเป็น CC0 ทั้งหมด

## 2026-12-01 — สกิล story-engine (หาหัวข้อ/บทสตอรี่/ตรวจบท) — branch test/story-engine
- ย้ายสกิลจากรีโป vector2d-1 มาปรับ path ให้เข้ากับรีโปนี้ (films/<ชื่อ>/, memory/) + รองรับคลิปไม่มีเสียงพูด
- ที่มา: รีเสิร์ชช่อง 2D ต่างประเทศ (Kok Bisa?, TED-Ed, Zack D. Films, Hoyos, Galloway) → โครง ฮุก→สัญญา→ความเชื่อผิด→แต่→Re-hook→เพราะงั้น→เฉลย→จบสั้น
- เทส: tests/brainfreeze.md (บทเดิม vs บทใหม่ ทำในรีโป vector2d-1)
- ค้าง: ยังไม่ได้รวมเข้า branch หลัก รอชิเทส; โหมด topic ยังไม่ได้รันจริง; graphify update ไม่ได้รัน (เซสชันนี้ไม่มี graphify)

## 2026-12-01 — คลังเสียง sfxlib + ซาวด์ v2 ของ "ไม่มีทางลัด"
- สร้าง sfxlib/ (72 เสียง CC0 จาก Freesound, 12 หมวด, catalog.csv + CREDITS.md) ด้วย tools/build_sfxlib.py แล้วลงทะเบียนเป็น main library ของ real-sfx
- บางไฟล์ในคลังผิดหมวด (ค้นแล้วเพี้ยน) → ใช้ `earshot rank "<คำอธิบาย>" files` เลือกก่อนใช้เสมอ
- earshot critique v1: 17/23 (เสียงโล่ง, 13/21 จุดตัดไม่มีเสียง, -17 LUFS, ช่วง 20-24 ฟังสังเคราะห์, เบสบาง)
- v2 (แยกไฟล์ ไม่แตะ v1): films/ceo/audio_mix_v2.py + make_v2.sh → no-shortcut-v2.mp4; เสียงจริงแทนเสียงสังเคราะห์, whoosh ทุกคัท, คลิกตามจังหวะมอนทาจ, stop-down ก่อน 25s, เบส, HPF 35Hz, -14 LUFS
- ผล v2: 23/23 launch-grade, realness 0.86; เหลือ tip 11.00 / 13.40 ยังไม่มีเสียงตรงคัท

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
