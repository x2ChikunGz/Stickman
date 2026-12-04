# Ink style — our channel look (v1, 1 ธ.ค. 2569)

Engine: `engine/shared/style_ink.js`. Opt in per character with `style:'ink'` on its colour object; everything else
(rig, IK, poses, actions, camera, props, QA) is shared, so a film can switch look with one flag (`INK_STYLE` in `films/water/film.js`).

## Reference read-out (นายจ๋อง, public thumbnail of "บ้านเช่าเดือนละ 1,500 บาท", YouTube r4uM3eFLxng)
The video itself could not be downloaded here (YouTube asked this machine to sign in / prove it is not a bot), so
rea-video / reanimate have not been run on footage yet. What the thumbnail shows:

| Element | Reference | What we take (the idea) | How ours differs (our identity) |
|---|---|---|---|
| Head | very large, near-white disc, thick black hand-drawn outline | big pale head, inked outline | warm cream skin (#FBF4E8), outline in our ink colour #1c1a2b, slight wobble |
| Face | black oval eyes, tiny nose tick, small mouth | minimal dot-eyes + nose tick | eyes keep a white highlight dot; brows carry emotion; blush / sweat / eye-bag options |
| Hair | chunky dark shapes with strand marks | shape-based hair presets | our own presets: messy fringe (Ton), bun (Yai), spiky (Bird), cap (guard); helmet for riders |
| Body | clothed torso (polo with collar + buttons, band tee), thin stick limbs | shirt torso + stick limbs | our palette clothing (rider orange, lavender, green), round mitten hands in skin colour, shadow side on the shirt |
| Emotion | red zig-zag "anxiety" marks, dark eye bags | comic marks | marks in our accent colours (anx red, joy amber, shock rays) |
| Background | gritty painted interiors with ink edges, warm practical bulb vs cold room | texture + ink edges + practical light | procedural grit that sticks to the world (no swimming), ink edges on set pieces, our dusk/teal palette, light pools via `inkMood` |
| Titles | white brush Thai text, black stroke, red brush underline | bold Thai title cards | Kanit 800 + our stamp boxes (not copied) |

Rules: do not copy their characters, faces, hair designs, fonts or channel branding. Keep our own cast and palette.

## API
- Character fields: `style:'ink', skin, cloth, hood (shirt shadow), hair, hairStyle:'messy'|'side'|'bob'|'bun'|'spiky'|'cap', shoe, line, collar, collarCol, print`
- Pose extras: `tired` (eye bags 0..1), `sweat`, `blush`, `marks:'anx'|'shock'|'joy'`, `helmet:'#colour'` (drawn by the ink head)
- Sets: `inkGrit(layerCtx, cam, seed, alpha)`, `inkRect(x, x0, y0, w, h)`, `inkMood(cam, lampWorld)`; `otsShoulderInk` is used automatically by `otsShoulder` for ink characters

## Next, when a reference video file is available
Put the mp4 in a folder and run `rea-video survey ref.mp4 -o out/nj` then `rea-video decompose ref.mp4 -o out/nj --lang en`
(shot list, timing, camera sizes, subtitles/title cards, sound). Use `reanimate` on a few seconds of character motion to measure
timing/easing and compare our render against it frame by frame.
