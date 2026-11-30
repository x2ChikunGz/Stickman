"""Sound mix: no voice. Effects + an emotional score that follows the story arc:
hook (low, uneasy) -> sad piano (struggle) -> silence (low point) -> one note (spark) -> hopeful build -> climax -> soft resolve."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix, SR, decode, _lp, _hp

info = json.load(open("film.json"))
D = info["dur"]
m = Mix(D, seed=9)
EV = {}
for e in info["events"]:
    EV.setdefault(e["k"], []).append(e["t"])

def file_sfx(path, t, g=.5, pan=0., lp=9000, wet=.2, fade=None):
    a = _lp(decode(path), lp)
    if fade: a = a[: int(fade * SR)] * np.minimum(1, (int(fade * SR) - np.arange(min(len(a), int(fade * SR)))) / (.4 * SR))
    m.put(t, a, g, pan, wet)

# ---------------- effects ----------------
m.air_bed([(0, .5), (2.9, .5), (3.0, 0), (28, 0), (28.1, .5), (D, .4)])            # office hush
m.room_bed([(0, 0), (3, 0), (3.1, .7), (6.9, .7), (7, 0), (11, 0), (11.1, .6), (14.9, .6), (15, 0), (19, 0), (19.1, .5), (21.9, .5), (22, 0), (D, 0)])
m.rain_bed([(0, 0), (6.95, 0), (7.05, .9), (10.9, .9), (11, 0), (15, 0), (15.1, 1), (18.9, .8), (19, 0), (D, 0)])
m.street_bed([(0, 0), (6.95, 0), (7.05, .5), (10.9, .5), (11, 0), (22, 0), (22.1, .45), (24.9, .45), (25, 0), (D, 0)])
m.drone([(0, .3), (2.6, .45), (3, .1), (11, .25), (14.5, .5), (15, .6), (17.2, .6), (17.6, .1), (19, 0), (D, 0)])
for k in ("walk2", "walk5"):
    for t in info["plants"].get(k, []): m.boots(t - .03, pan=.2, surface="concrete", g=.42)
for t in info["plants"].get("walk6", []): m.step(t - .03, pan=0, g=.3, surface="wood")
for t in EV.get("heart", []): m.heart(t, g=.7)
for t in EV.get("rewind", []): m.whoosh(t, d=.45, g=.6); m.nb(t + .25, 2000, 9000, .3, .2, .1, .12)
# night typing (real recording), clock ticks
file_sfx("sfx/typing.mp3", 3.2, g=.35, pan=.3, lp=7000, fade=3.7)
for i in range(4): m.tick(3.5 + i, g=.05, pan=-.5)
for t in EV.get("yawn", []): m.sigh(t, g=.25)
for t in EV.get("bus", []): m.engine_pass(t, d=1.6, pan0=-.9, pan1=.9, g=.22)
for t in EV.get("splash", []): m.splash(t, g=1.1, pan=.1); m.nb(t + .05, 300, 2400, .6, .02, .5, .25, .1)
for t in EV.get("thunder", []): m.thunder(t, g=.5)
for t in EV.get("slam", []):          # paper slam + stamp, pitched down so they feel heavy
    m.sfx("impactwood-heavy-001", t, .62, 2400, .7, .2, .35)
    file_sfx("sfx/thump.mp3", t + .12, g=.8, pan=.25, lp=3000)
    m.heart(t + .35, g=.45)
for t in EV.get("spark", []): m.nb(t, 3000, 9000, .9, .4, .5, .05)
# montage: clock ticks that accelerate, typing again, rising noise riser
tt, gap = 19.0, .5
while tt < 22:
    m.tick(tt, g=.06, pan=-.5); tt += gap; gap = max(.09, gap * .86)
file_sfx("sfx/typing.mp3", 19.0, g=.4, pan=.3, lp=8000, fade=3.0)
rs = np.arange(int(5.7 * SR)) / SR
riser = _hp(m.noise(len(rs)), 900) * (rs / rs[-1]) ** 2.2 * .09
m.put(19.05, riser, 1, 0, .4)
for t in EV.get("whoosh", []): m.whoosh(t, d=.5, g=.7)
for t in EV.get("hit", []):
    boom = np.sin(2 * np.pi * 48 * rs[: int(1.6 * SR)] * np.exp(-rs[: int(1.6 * SR)] * .9)) * np.exp(-rs[: int(1.6 * SR)] * 2.6)
    m.put(t, boom, .9, 0, .5); m.nb(t, 200, 3000, .5, .005, .45, .4)
for t in EV.get("applause", []): file_sfx("sfx/applause.mp3", t, g=.4, pan=0, lp=9000, wet=.35, fade=3.1)

# ---------------- score ----------------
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

# hook: one low uneasy pad
pad(0, 2.7, [45, 52, 57], .010, att=1.2, rel=.4)
# struggle: sad piano, Am - F - C - G - Am - F - Dm - E, 70 bpm, then slowing into the low point
sad = [[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]]
beat = 60/70; t = 3.1
for n, ch in enumerate(sad):
    if t > 14.6: break
    pad(t, t + beat*2, [ch[0]-12, ch[0]], .006)
    for q, idx in enumerate([0, 2, 1, 2]):
        note(t + q*beat/2, ch[idx] + 12, .05 + .01*(n > 3), pan=-.3 if q % 2 else .3)
    note(t, ch[0] - 12, .05, dur=3, bright=900, decay=1.2)
    t += beat*2
# low point 15.0-17.25: silence (only rain + heartbeat). spark: one held high note
note(17.25, 76, .09, dur=4, decay=.8, bright=4000)
note(17.25, 64, .05, dur=4, decay=.9)
pad(17.4, 18.9, [52, 59, 64], .007, att=1.0, rel=.4)
# hope: C - G - Am - F at 100 bpm, density and level rising, low pulse
hope = [[48,52,55],[55,59,62],[57,60,64],[53,57,60]]
beat = .6; t = 19.0; n = 0
while t < 24.9:
    ch = hope[n % 4]; lvl = .5 + .5 * (t - 19) / 6
    pad(t, t + beat*4, [ch[0]-12, ch[0], ch[1]], .007 * lvl, att=.3, rel=.3)
    sub = 8 if t > 21.4 else 4
    for q in range(sub):
        note(t + q*beat*4/sub, ch[[0,1,2,1,0,2,1,2][q % 8]] + 12, .045 * lvl, dur=1.6, pan=-.35 if q % 2 else .35, decay=3.5)
    for q in range(4):
        note(t + q*beat, ch[0] - 24, .07 * lvl, dur=.5, bright=300, decay=7)   # pulse
    t += beat*4; n += 1
# climax 25.0: big C major, then F - C resolve under the ending
pad(25.0, 27.9, [36, 48, 52, 55, 60, 64], .009, att=.05, rel=.6, cut=2200)
for v, dt in [(72, 0), (76, .15), (79, .3), (84, .45)]: note(25.0 + dt, v, .07, dur=2.5, decay=1.6, bright=4200)
for i, v in enumerate([67, 72, 76, 72, 67, 72, 76, 79]): note(25.6 + i*.3, v, .035, dur=1.4, decay=3)
pad(28.0, 29.2, [41, 53, 57, 60], .008, att=.4, rel=.6)
pad(29.0, 29.5, [36, 48, 55, 64], .008, att=.3, rel=.45)
note(28.1, 69, .05, dur=2, decay=1.2); note(28.7, 72, .05, dur=1.8, decay=1.2); note(29.1, 76, .06, dur=1.4, decay=1.4)
m.write("audio.wav")
