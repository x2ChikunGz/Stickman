"""Sound for "น้ำเปล่าขวดเดียว": ElevenLabs Thai voices (vo/lines), real CC0 recordings (sfx/, ../../sfxlib) and
real CC0 piano cues (music/), with the music ducked under every line. build.py runs this in the film folder."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix, SR, decode, _lp, _hp

info = json.load(open("film.json")); D = info["dur"]; m = Mix(D, seed=11)
EV = {}
for e in info["events"]: EV.setdefault(e["k"], []).append(e["t"])
PL = info["plants"]
LIB = os.path.join("..", "..", "sfxlib")
_c = {}
def snd(p, ch=1):
    if (p, ch) not in _c: _c[(p, ch)] = decode(p, ch)
    return _c[(p, ch)]
def play(p, t, g=.5, pan=0., lp=14000, hp=30, wet=.2, dur=None, off=0., fin=0., fout=.15, rate=1.):
    a = snd(p)[int(off * SR):]
    if rate != 1.: a = np.interp(np.arange(0, len(a), rate), np.arange(len(a)), a)
    if dur: a = a[: int(dur * SR)]
    a = a.copy(); n = len(a); k = np.arange(n)
    if n == 0: return
    if fin > 0: a *= np.minimum(1, k / (fin * SR))
    if fout > 0: a *= np.minimum(1, (n - k) / (fout * SR))
    m.put(t, _hp(_lp(a, lp), hp), g, pan, wet)
def bed(p, t0, t1, g, lp=12000, fin=1., fout=1., pan=0.):
    t, a = t0, snd(p); L = len(a) / SR
    while t < t1 - .05:
        d = min(L - .3, t1 - t)
        if d < .4: break
        play(p, t, g, pan, lp, wet=.05, dur=d, fin=fin if t == t0 else .3, fout=fout if t + d >= t1 - .01 else .3); t += d - .3

# ---------------- voice: one line per file, placed on the same clock as the picture ----------------
src = open("lines.js").read(); lines = json.loads(src[src.index("["): src.rindex("]") + 1])
VO_GAIN = {"ton7": .8, "ton8": .9, "yai6": 1.15, "yai5": 1.1, "ton9": 1.15}
for l in lines:
    v = decode(f"vo/lines/{l['id']}.wav"); rms = np.sqrt((v ** 2).mean()) + 1e-9
    v = v / rms * .075 * VO_GAIN.get(l["id"], 1.)            # every line to the same speech level, then a few by hand
    v = _hp(v, 90); i = int(l["t"] * SR); j = min(m.N, i + len(v)); m.vo[i:j] += v[: j - i]
# a whisper of room on the voice so it sits in the scene
m.wet[: m.N] += m.vo * .05

# ---------------- ambience beds per scene ----------------
SC = [c / 30 for c in info["cuts"]]
def scene(i): return SC[i], SC[i + 1]
for i in (1, 2, 5, 6):                                         # the soi at night: rain + crickets/hum
    a, b = scene(i); bed("sfx/rain.mp3", a, b, .55 if i in (1, 2) else .35, fin=.3, fout=.3); bed("sfx/crickets.mp3", a, b, .3, fin=.3, fout=.3)
bed("sfx/rain.mp3", 0, SC[1], .25, lp=5000, fin=.4, fout=.2)  # phone close-up: rain beyond
for i in (3, 4, 7, 12):                                        # corridor: fluorescent hum, distant rain
    a, b = scene(i); bed("sfx/fluor.mp3", a, b, .22, lp=8000, fin=.3, fout=.3); bed("sfx/rain.mp3", a, b, .08 if i != 12 else 0, lp=2500, fin=.3, fout=.3)
a, b = scene(8); bed(f"{LIB}/ambience/ambience_horrorroomtone_wav_672086.mp3", a, b, .35, fin=.2, fout=.4)
a, b = scene(9); bed(f"{LIB}/ambience/ambience_room_ambience_in_a_huge_skyscrap_457567.mp3", a, b, .25, fin=.6, fout=.6)
a, b = scene(10); bed("sfx/fluor.mp3", a, b, .12, lp=6000, fin=.6, fout=.6)
for t in np.arange(SC[10] + .8, SC[11] - .5, 1.05): play("sfx/monitor.mp3", t, .06, .5, 5000, dur=.25, fout=.08)
bed("sfx/rain.mp3", SC[11], SC[12], .18, lp=5000, fin=.2, fout=.2)

# ---------------- foley on the picture's events ----------------
for t in EV.get("ding", []): play("sfx/ding.mp3", t, .7, .1, wet=.1)
for t in EV.get("ding2", []): play(f"{LIB}/chime/chime_ui_toast_notification_878254.mp3", t, .35, .1)
for t in EV.get("helmet", []): play(f"{LIB}/foley/foley_leather_stress_3_short_501013.mp3", t, .45, .2)
for t in EV.get("bike", []): play("sfx/moto.mp3", t, .45, .3, 6000, dur=2.6, fout=.8)
play("sfx/motopass.mp3", SC[2] - .2, .7, 0, 9000, fin=.2, fout=.6)                       # first ride
play("sfx/vespa.mp3", SC[6] - .2, .42, 0, 9000, dur=SC[7] - SC[6] + .2, fin=.1, fout=.4)   # the fast ride
for t in EV.get("knock", []): play("sfx/knock.mp3", t, .55, -.2, dur=.25, fout=.05)
for t in EV.get("knockhard", []): play("sfx/knock.mp3", t, .9, -.2, dur=.25, fout=.05, rate=1.08)
for t in EV.get("door", []): m.door_open(t, pan=-.2)
for t in EV.get("doorclose", []): play("sfx/doorclose.mp3", t, .5, -.2)
for t in EV.get("keys", []): play("sfx/keys.mp3", t, .45, -.4, dur=1.4, fout=.3)
for t in EV.get("coin", []): play("sfx/coins.mp3", t, .55, -.1)
for t in EV.get("bottle", []): play(f"{LIB}/foley/foley_leather_stress_4_long_501012.mp3", t, .2, 0, dur=.4)
for t in EV.get("flip", []): play(f"{LIB}/whoosh/whoosh_woosh_plastic_perforated_steak_s_742903.mp3", t - .1, .35, .2)
for t in EV.get("thud", []): play("sfx/bodyfall.mp3", t - .4, .25, 0, 2500, dur=.8)
for t in EV.get("siren", []): play("sfx/siren.mp3", t, .45, .4, 7000, fin=1.5, fout=.6, dur=SC[9] - t + .3)
for t in EV.get("fridge", []): play("sfx/fridge.mp3", t, .7, .2)
for t in EV.get("reveal", []): play(f"{LIB}/heart/heart_boom_wav_135357.mp3", t, .35, 0, 1500, wet=.4)
for t in EV.get("cap", []): play("sfx/bottlecap.mp3", t, .5, .1, dur=1.0)
for t in EV.get("card", []): play(f"{LIB}/whoosh/whoosh_swinging_staff_whoosh_low_03_wav_422495.mp3", t - .2, .3)
for t in EV.get("setup", []): play(f"{LIB}/whoosh/whoosh_jacket_cloth_rustle_3_494789.mp3", t - .06, .14, .2, 7000, dur=.5, fout=.2)
# accents on cuts that have no event of their own
for i, c in enumerate(SC[1:-1], 1):
    if i in (1, 3, 5, 7, 10, 12): play(f"{LIB}/whoosh/whoosh_jacket_cloth_rustle_3_494789.mp3", c - .1, .25, .3 if i % 2 else -.3)
for k, surf, g in (("wout1", "concrete", .35), ("wout2", "concrete", .4), ("win", "concrete", .38), ("waway", "concrete", .38), ("wrun", "concrete", .55), ("wguard", "concrete", .35), ("wfridge", "wood", .3)):
    for t in PL.get(k, []): m.step(t - .03, pan=.2, g=g, surface=surf)

# ---------------- music: five real piano/pad cues, ducked under the dialogue ----------------
def cue(p, t0, t1, gdb, off=0., fin=2., fout=2.5):
    a = snd(p, 2)[int(off * SR):]; n = min(len(a), int((t1 - t0) * SR)); a = a[:n].copy(); k = np.arange(n)
    e = np.minimum(1, k / (fin * SR)) * np.minimum(1, (n - k) / (fout * SR)); g = 10 ** (gdb / 20); i = int(t0 * SR); j = min(m.N, i + n)
    m.mus[0][i:j] += a[: j - i, 0] * e[: j - i] * g; m.mus[1][i:j] += a[: j - i, 1] * e[: j - i] * g
cue("music/sleepy.mp3", 6.6, 58.5, -21, fin=3, fout=2.5)
cue("music/melancholic.mp3", 57.8, 75.0, -19, fin=1.5, fout=2)
cue("music/uncertain.mp3", 74.5, 113.0, -20, off=6, fin=3, fout=.4)
cue("music/emotional.mp3", 122.0, 153.0, -17, fin=4, fout=2.5)
cue("music/bittersweet.mp3", 151.5, D, -16, fin=2, fout=3)
# duck: music down ~7 dB while anyone speaks
env = np.abs(m.vo); w = int(.25 * SR); cs = np.concatenate([[0], np.cumsum(env)]); idx = np.arange(m.N); env = (cs[np.minimum(m.N, idx + w // 2)] - cs[np.maximum(0, idx - w // 2)]) / w; env = np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
duck = 1 - .55 * env
for ch in range(2): m.mus[ch] *= duck
m.write("audio.wav")
