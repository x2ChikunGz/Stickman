# Stickman visual engine

Everything a film needs to render lives in this repo. Nothing is read from `~/.claude/skills` at build time.

```
engine/
  vendor/stickman/     upstream engine + build scripts + sfx (krishnagoswami52/stickman-skill, MIT; see UPSTREAM.txt)
    engine/            core.js chars.js motion.js props.js sets/*.js   (canvas, rig, walk, props, stock sets)
    scripts/           build.py (render+audio+mux+audit), stills.py, audit.py, audio_kit.py, tts.py, ...
    sfx/               the stock foley audio_kit.py loads by name
  shared/              our engine on top of it (load after the vendored files, before the film)
    rig.js             drawPerson v2: arm behind the torso (p.behind), per-knee bend (p.kneeDir), 3/4 head turn (p.turn)
    pose.js            toRig/rig2w/h2wB, soft reach (no locked arms), handTo, leanToReach, stance, sitPose/sitBlend,
                       crouchPose, kneelPose, drawLying (fallen), feetShadow
    actions.js         beat() = anticipation → action → follow-through → settle, and the library:
                       idle listen speak · look turn react · knock give pickUp · sit stand crouch kneel ·
                       fallAngle help · reach drink · run stop
    camera.js          shot('EWS'|'WS'|'MS'|'MCU'|'CU'|'ECU', subject, {angle:'high'|'low', side}), pushIn, track, ots,
                       schedule (set-ups by time), otsShoulder (foreground shoulder), qaCam (camera into the QA report)
    environment.js     LIGHT presets + grade(), dof(), materials (wood, metal, plastic, glass, fabric folds, wet, tiles), doorShaft
    props.js           holdFrame/drawHeld (props anchored along the forearm), propPhone, propBottle, propCoins, restOn, bottle, seatChair
    qa.py              visual QA from the real render (see below)
```

## Make a film
`films/<name>/index.html` loads, in order: the vendored `engine/*.js` and `sets/*.js`, then `shared/*.js`, then the film's own
files (`film.js` and any helpers). See `films/water/index.html`. A film holds only its scenes, characters, shot timeline,
story assets (voice, music, sfx, subs) and settings.

## Build
```
tools/build_film.sh water --jobs 4            # whole film -> films/water/water_raw.mp4
tools/build_film.sh water --shots 8 10 --jobs 4   # re-render only these shots (others are reused)
films/water/make_final.sh                     # master audio (-15 LUFS) + burn TH/EN subtitles -> one-bottle.mp4 (1920x1080, 30 fps)
```
Needs: ffmpeg (with libass), python3 with playwright (Chromium), numpy, scipy. Thai fonts Sarabun/Kanit in a fontconfig path
(the SessionStart hook installs them). `audio_mix.py` gets the vendored scripts through `STICKMAN_SCRIPTS`, which build.py sets.

## QA (mandatory before calling a change done)
```
tools/qa_film.sh water films/water/one-bottle.mp4 --from 110 --to 168 --motion "113:117,146.5:150" --times "113,115,116.6,118" --subs subs/water.ass
```
Writes `films/water/qa/report.md` + sheets. Checks IK reach, contacts, foot skate, head crop / off-screen (needs `qaCam(cam)` in the film's
draw), flicker, subtitle safe area and subtitles over faces, scale consistency. Then look at the sheets yourself.

## Delivery
Masters stay 1920×1080 30 fps. Compressed copies (e.g. `*-10mb.mp4`, 720p) are separate files made from the master, never upscaled back.
