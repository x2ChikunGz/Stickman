---
name: openverse-sfx
description: Find and download free sound effects (whoosh, pop, footsteps, impact, ambience, etc.) from Openverse with license info and auto-written credits. Use whenever a video/clip needs SFX or the user asks for sound effects / เสียงเอฟเฟค / ซาวด์.
---

# Openverse SFX

Tool: `python3 tools/openverse_sfx.py` (in the Stickman repo; no API key).

1. Search in **English** keywords (Openverse is English-indexed), short SFX first:
   `python3 tools/openverse_sfx.py search "cartoon pop" --max-sec 3 --license cc0,by`
2. Pick by duration/title, then download:
   `python3 tools/openverse_sfx.py get <id> --out <project>/sfx --name pop`
3. `<out>/CREDITS.md` is appended automatically — include it in the video description when license is not CC0.

Licenses: prefer `cc0` (no credit needed) then `by` (credit required). Avoid `nc` for monetized videos, and `nd` if you will edit the sound.
Tips: add `--source freesound` for the best SFX library; `--json` for full metadata; anonymous API is rate-limited, so search a few times, not dozens.
Check a downloaded file with `ffprobe` and trim with `ffmpeg -ss 0 -t 1.5` if needed.
