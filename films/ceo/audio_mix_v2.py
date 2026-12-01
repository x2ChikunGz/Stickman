"""Sound mix v2 (does NOT touch v1 audio.wav / no-shortcut.mp4). Writes audio_v2.wav.
Changes from earshot critique of v1: real recordings from sfxlib replace synthesized heart/boom/riser/ticks,
an accent on every cut, denser foley, a stop-down before the climax, a bass layer under the hope/climax music,
then (in make_v2.sh) high-pass 35 Hz and loudness to -14 LUFS / -1 dBTP."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix, SR, decode, _lp, _hp

LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "sfxlib")
info = json.load(open("film.json"))
D = info["dur"]
m = Mix(D, seed=9)
EV = {}
for e in info["events"]:
    EV.setdefault(e["k"], []).append(e["t"])
CUTS = [c / 30 for c in info.get("cuts", [0, 90, 210, 330, 450, 570, 660, 750, 840, 900])][1:-1]
_cache = {}
def snd(path):
    p = path if os.path.isabs(path) or path.startswith("sfx/") else os.path.join(LIB, path)
    if p not in _cache: _cache[p] = decode(p)
    return _cache[p]
def play(path, t, g=.5, pan=0., lp=12000, hp=35, wet=.2, dur=None, fin=0., fout=.25, rate=1.):
    a = snd(path)
    if rate != 1.: a = np.interp(np.arange(0, len(a), rate), np.arange(len(a)), a)
    if dur: a = a[: int(dur * SR)].copy()
    else: a = a.copy()
    n = len(a); k = np.arange(n)
    if fin > 0: a *= np.minimum(1, k / (fin * SR))
    if fout > 0: a *= np.minimum(1, (n - k) / (fout * SR))
    m.put(t, _hp(_lp(a, lp), hp), g, pan, wet)
def loop(path, t0, t1, g=.3, pan=0., lp=12000, fin=.4, fout=.5):
    t = t0; a = snd(path); L = len(a) / SR
    while t < t1:
        d = min(L, t1 - t); play(path, t, g, pan, lp, dur=d, fin=fin if t == t0 else .05, fout=fout if t + d >= t1 else .05); t += L - .05

HEART = "heart/heart_heartbeat_loop_73_146_bpm_wav_701100.mp3"
BOOM = "heart/heart_techno_kick_heavy_low_end_boom_787668.mp3"
IMPACT = "hit/hit_sound_design_elements_impact_sfx_812709.mp3"
WH = ["whoosh/whoosh_swinging_staff_whoosh_low_03_wav_422495.mp3", "whoosh/whoosh_woosh_plastic_perforated_steak_s_742903.mp3",
      "whoosh/whoosh_swishes_9_hill_curve_stronger_wa_614169.mp3"]
RISER = "riser/riser_rise5_wav_334525.mp3"
CLOCK = "clock/clock_clock_128_bpm_half_speed_wav_342299.mp3"
PAPER = "paper/paper_book_drop_4_484900.mp3"
ROOM_HI = "ambience/ambience_room_ambience_in_a_huge_skyscrap_457567.mp3"
CLAP = ["crowd/crowd_medium_crowd_clapping_4_432327.mp3", "crowd/crowd_applause_in_church_716568.mp3"]
KEY = ["keys/keys_classic_click_671105.mp3", "keys/keys_keyboard_click_679319.mp3", "keys/keys_button_on_parade_670266.mp3"]

# ---------------- beds (kept from v1 where they were real; office now a real skyscraper room) ----------------
play(ROOM_HI, 0, g=.5, dur=3.0, fin=.2, fout=.15)
play(ROOM_HI, 28.0, g=.5, dur=2.0, fin=.3, fout=.6)
m.room_bed([(0, 0), (3, 0), (3.1, .6), (6.9, .6), (7, 0), (11, 0), (11.1, .5), (14.9, .5), (15, 0), (19, 0), (19.1, .4), (21.9, .4), (22, 0), (D, 0)])
m.rain_bed([(0, 0), (6.95, 0), (7.05, .9), (10.9, .9), (11, 0), (15, 0), (15.1, 1), (18.9, .8), (19, 0), (D, 0)])
m.street_bed([(0, 0), (6.95, 0), (7.05, .5), (10.9, .5), (11, 0), (22, 0), (22.1, .45), (24.55, .45), (24.6, 0), (D, 0)])

# ---------------- accents on every cut (critique: 13 of 21 visual events had no new attack) ----------------
for i, c in enumerate(CUTS):
    if abs(c - 25.0) < .05 or abs(c - 3.0) < .05: continue          # those two get their own big moment below
    play(WH[i % 3], c - .12, g=.55, pan=(-.3 if i % 2 else .3), fout=.1)
# hook -> rewind: real whoosh pair + a reverse-feel riser peak on the cut at 3.0
play(WH[2], 2.55, g=.75, fout=.1); play(WH[0], 2.95, g=.6, pan=-.2)
play(RISER, 2.0, g=.35, dur=1.0, fin=.6, fout=.05, rate=4.0)

# ---------------- story foley ----------------
for t in (.2, 1.25): play(HEART, t, g=.8, lp=900, dur=.75, fout=.2)
play(CLOCK, 3.3, g=.25, pan=-.5, dur=3.6, fin=.2, fout=.4, lp=6000)
play("sfx/typing.mp3", 3.2, g=.35, pan=.3, lp=7000, dur=3.7, fout=.4)
for t in EV.get("yawn", []): m.sigh(t, g=.25)
for t in info["plants"].get("walk2", []) + info["plants"].get("walk5", []): m.boots(t - .03, pan=.2, surface="concrete", g=.42)
for t in info["plants"].get("walk6", []): m.step(t - .03, pan=0, g=.3, surface="wood")
for t in EV.get("bus", []): m.engine_pass(t, d=1.6, pan0=-.9, pan1=.9, g=.22)
for t in EV.get("splash", []): m.splash(t, g=1.1, pan=.1); m.nb(t + .05, 300, 2400, .6, .02, .5, .25, .1)
for t in EV.get("thunder", []): m.thunder(t, g=.5)
for i, t in enumerate(EV.get("slam", [])):          # real book/paper slam + thump + a heartbeat after each
    play(PAPER, t, g=.85 + .1 * i, pan=.2, lp=5000)
    play("sfx/thump.mp3", t + .12, g=.7, pan=.25, lp=3000)
    play(HEART, t + .4, g=.55 + .15 * i, lp=900, dur=.75, fout=.2)
# low point: heartbeats in the rain, then a deep boom on the spark
for t in (15.6, 16.5): play(HEART, t, g=.9, lp=900, dur=.75, fout=.2)
play(BOOM, 17.25, g=.45, lp=2500)
for t in EV.get("spark", []): m.nb(t, 3000, 9000, .9, .4, .5, .05)

# ---------------- montage 19-22: real clicks on every day/night flip, accelerating real clock, real riser ----------------
k = 0
for f in range(570, 660):
    if (f // 30 * 30 + f % 30) and int(f / 30 * 3.4) != int((f - 1) / 30 * 3.4):
        play(KEY[k % 3], f / 30, g=.35, pan=(-.4 if k % 2 else .4), lp=9000); k += 1
tt, gap = 19.0, .5
while tt < 22:
    play(CLOCK, tt, g=.22, pan=-.5, dur=.12, fout=.03, lp=6000); tt += gap; gap = max(.09, gap * .86)
play("sfx/typing.mp3", 19.0, g=.4, pan=.3, lp=8000, dur=3.0, fout=.3)
play(RISER, 19.0, g=.55, dur=5.55, fin=1.5, fout=.05, rate=8.0 / 5.6)   # peaks into the stop-down

# ---------------- stop-down 24.6-24.95, then the climax hit at 25.0 ----------------
play(WH[2], 24.82, g=.8, fout=.05)
play(IMPACT, 25.0, g=1.0, lp=9000, wet=.4)
play(BOOM, 25.0, g=.8, lp=1800, wet=.3)
for i, c in enumerate(CLAP): play(c, 25.35 + i * .25, g=.42, pan=(-.25 if i else .25), wet=.35, dur=3.0, fin=.3, fout=.6)
play(WH[0], 27.88, g=.45, fout=.1)

# ---------------- score (v1 composition + bass layer; same notes, so the film's feel is kept) ----------------
nf = lambda v: 440 * 2 ** ((v - 69) / 12)
def note(t0, v, g, dur=2.4, pan=0., bright=2600, decay=2.6):
    k = np.arange(int(dur * SR)) / SR; f = nf(v)
    s = (np.sin(2*np.pi*f*k) + .35*np.sin(4*np.pi*f*k) + .1*np.sin(6*np.pi*f*k)) * np.exp(-k*decay) * np.minimum(1, k/.005)
    s = _lp(s, bright); i = int(t0 * SR); j = min(m.N, i + len(s))
    if 0 <= i < m.N:
        m.mus[0][i:j] += s[: j-i] * g * np.cos((pan+1)*np.pi/4); m.mus[1][i:j] += s[: j-i] * g * np.sin((pan+1)*np.pi/4)
def pad(t0, t1, chord, g, att=.8, rel=1.0, cut=1300):
    i, j = int(t0 * SR), min(m.N, int((t1 + rel) * SR)); k = np.arange(j - i) / SR
    e = np.minimum(1, k / att) * np.clip((t1 + rel - t0 - k) / rel, 0, 1)
    s = sum(np.sin(2*np.pi*nf(v)*k) + .5*np.sin(2*np.pi*nf(v)*1.004*k + 1) for v in chord)
    s = _lp(s, cut) * e * g; m.mus[0][i:j] += s; m.mus[1][i:j] += s
def bass(t0, t1, v, g):                     # warm bass with 2nd/3rd harmonics so it reads on small speakers
    i, j = int(t0 * SR), min(m.N, int(t1 * SR)); k = np.arange(j - i) / SR; f = nf(v)
    e = np.minimum(1, k / .02) * np.clip((t1 - t0 - k) / .15, 0, 1)
    s = (np.sin(2*np.pi*f*k) + .5*np.sin(4*np.pi*f*k) + .25*np.sin(6*np.pi*f*k)) * e * g
    s = _lp(s, 600); m.mus[0][i:j] += s; m.mus[1][i:j] += s

pad(0, 2.7, [45, 52, 57], .010, att=1.2, rel=.4)
sad = [[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]]
beat = 60/70; t = 3.1
for n, ch in enumerate(sad):
    if t > 14.6: break
    pad(t, t + beat*2, [ch[0]-12, ch[0]], .006)
    for q, idx in enumerate([0, 2, 1, 2]):
        note(t + q*beat/2, ch[idx] + 12, .05 + .01*(n > 3), pan=-.3 if q % 2 else .3)
    note(t, ch[0] - 12, .05, dur=3, bright=900, decay=1.2)
    bass(t, t + beat*2 - .05, ch[0] - 24, .03)
    t += beat*2
note(17.25, 76, .09, dur=4, decay=.8, bright=4000); note(17.25, 64, .05, dur=4, decay=.9)
pad(17.4, 18.9, [52, 59, 64], .007, att=1.0, rel=.4)
hope = [[48,52,55],[55,59,62],[57,60,64],[53,57,60]]
beat = .6; t = 19.0; n = 0
while t < 24.55:
    ch = hope[n % 4]; lvl = .5 + .5 * (t - 19) / 6
    end = min(t + beat*4, 24.6)
    pad(t, end - .3, [ch[0]-12, ch[0], ch[1]], .007 * lvl, att=.3, rel=.3)
    sub = 8 if t > 21.4 else 4
    for q in range(sub):
        tq = t + q*beat*4/sub
        if tq < 24.55: note(tq, ch[[0,1,2,1,0,2,1,2][q % 8]] + 12, .045 * lvl, dur=min(1.6, 24.6 - tq), pan=-.35 if q % 2 else .35, decay=3.5)
    for q in range(4):
        tq = t + q*beat
        if tq < 24.55: note(tq, ch[0] - 24, .07 * lvl, dur=.5, bright=300, decay=7); bass(tq, min(tq + beat*.9, 24.6), ch[0] - 24, .045 * lvl)
    t += beat*4; n += 1
pad(25.0, 27.9, [36, 48, 52, 55, 60, 64], .009, att=.05, rel=.6, cut=2200)
bass(25.0, 27.9, 36, .06)
for v, dt in [(72, 0), (76, .15), (79, .3), (84, .45)]: note(25.0 + dt, v, .07, dur=2.5, decay=1.6, bright=4200)
for i, v in enumerate([67, 72, 76, 72, 67, 72, 76, 79]): note(25.6 + i*.3, v, .035, dur=1.4, decay=3)
pad(28.0, 29.2, [41, 53, 57, 60], .008, att=.4, rel=.6); bass(28.0, 29.0, 29, .04)
pad(29.0, 29.5, [36, 48, 55, 64], .008, att=.3, rel=.45); bass(29.0, 29.8, 36, .04)
note(28.1, 69, .05, dur=2, decay=1.2); note(28.7, 72, .05, dur=1.8, decay=1.2); note(29.1, 76, .06, dur=1.4, decay=1.4)
m.write("audio_v2.wav")
