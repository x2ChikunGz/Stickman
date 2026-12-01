# Character direction: how our characters move and what they must never do

Used by the character director (`engine/shared/director.py` and the `character-director` agent). Each rule has a number the checker measures.

## 1. Research summary (sources at the end)
**Body mechanics (2D animation practice)**
- **Balance.** A standing character's centre of gravity (CoG) sits over its feet. When the upper body leans, the hips move the other way or a foot steps under it. When weight shifts, an arm or a leg counter-balances.
- **Contrapposto.** The hip lifts on the weight-bearing side and the shoulder on that side drops (they tilt opposite ways). The weight leg is straight, the free knee is soft.
- **Arcs.** Hands, head and CoG travel on curves, never straight lines. Moving a single joint alone (only the hand, only the head) reads as robotic.
- **Anticipation → action → follow-through → settle.** Every action has a small opposite move first and an overshoot after. Without them it pops; with too much it reads as cartoon slapstick.
- **Overlap.** The parts arrive at different times: the hips lead, then the torso, shoulders, head, arms and hands.
- **No twinning.** Avoid two arms or two legs doing the same thing at the same time, and avoid symmetric poses. Mirrored limbs read as stiff.

**Human limits (joint range of motion, measured adult data)**
| Joint | Normal range | Our hard limit |
|---|---|---|
| Elbow | flexion ~140–155°, extension 0° (no hyperextension) | interior angle ≥ 30°; never bend the wrong way; never fully locked by over-reach |
| Knee | flexion ~135–145° | interior ≥ 35°; the knee always points the way the body faces (except the back knee in a kneel) |
| Hip | flexion ~120–135°, extension ~10–20° | torso lean forward ≤ 70°, backward ≤ 20° |
| Neck | flexion ~70–90°, extension ~55°, side bend ~35° | head tilt ≤ 35° |
| Shoulder | flexion up to 180° | the arm must not pass through the face/head |

**Eyes and faces**
- Blink rate is about 17/min at rest, 4–5/min while reading and about 26/min in conversation. Listeners blink at the ends of the speaker's sentences.
- A blink lasts about 0.1–0.4 s (3–12 frames at 30 fps). Rule: blink at least every 6 s and at the line ends. The eyes move first, then the head turns.
- The eyes look where the body faces or toward the subject. Looking backwards over the body without a head turn reads as broken.

**What stick-figure / big-head channels do well** (Alan Becker style action, Thai storytelling channels, the นายจ๋อง thumbnail)
- Silhouettes stay readable: the limbs are thin, so the pose is the line of action. Keep hands off the torso silhouette unless they hold something.
- Emotion is carried by the head angle plus shoulder height. Comic marks (sweat, anxiety zig-zags) only add to a body pose, never replace it.
- Holds are short and alive: breathing, a blink, a small weight shift every 2–3 s.

## 2. Rules the director enforces (`director.py`)
| id | sev | what is checked |
|---|---|---|
| knee_backward | !!! | knee bent behind the hip–ankle line relative to facing (back knee of a tagged kneel allowed) |
| arm_face | !!! | upper arm or forearm passes within 0.55 head radius of the head centre (allowed with act `phone`/`drink`/`face`) |
| balance | !!! | standing (not walking/sitting/kneeling/lying): CoG (hips + lean) outside the feet span ± 40 |
| float | !!! | standing, lowest shoe more than 18 px (scaled) above the floor found for that character in the shot |
| knee_closed / elbow_closed | !! | interior angle < 35° / < 30° |
| arm_locked | !! | hand target beyond arm length by > 8 rig units (the arm locks straight) |
| hand_in_body | !! | hand and elbow inside the shirt silhouette (allowed: holding, phone, drink, lap when seated, arm drawn behind) |
| neck / spine_back | !! | tilt > 35° / lean back > 20° |
| pop | !! | a hand jumps > 60 px or the body > 45 px in one frame, away from cuts and in-shot camera set-ups |
| spine_fwd | ! | lean forward > 70° |
| frozen | ! | the whole pose unchanged for > 3 s |
| stare | ! | no blink for > 6 s |
| gaze_back | ! | eyes look behind the body (look × face < −0.65) |
| twin | ! | both hands mirrored exactly for > 2 s |

Act tags (`tagAct(p,'sit')`, automatic from sitPose/crouchPose/kneelPose/actDrink) tell the director a pose is intended.

## 3. Fixes that are now part of the engine
- `mixPose(a,b,k)`: crossfade between two actions over 0.15–0.25 s, so a switch never pops.
- `lapHands(p)`: seated hands rest on the thighs, and the far arm is drawn behind the torso (rig v2 `behind`).
- `actDrink`: the bottle goes in front of the mouth, the elbow stays open and the head tips back to meet it.
- Lean comes with the knee: when kneeling to help someone, the reach is blended in by the knee drop, so the body never tips over straight legs.

## 4. How to use
```
python3 engine/shared/director.py films/<film> --from 110 --to 170      # writes films/<film>/qa/director.md + .json
```
Then render stills at the flagged times (`stills.py`), fix the pose, and run it again until the high-severity rules (!!!) pass.

Sources: [AWN, Center of gravity](https://www.awn.com/blog/animation-lesson-center-gravity) · [Thinking Animation, Biomechanics and balance](https://thinkinganimation.com/biomechanics-and-balance) · [Animator Island, Animation physics pt 4](https://www.animatorisland.com/principles-of-animation-physics-part-4/) · [School of Motion, common 2D character mistakes](https://schoolofmotion.com/blog/new-to-2d-character-animation-here-are-the-most-common-mistakes-and-how-to-avoid-them) · [CG Channel, 10 subtle tricks](https://www.cgchannel.com/2024/10/10-subtle-tricks-to-improve-your-character-animation/) · [CDC Joint ROM study](https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index.html) · [WikEM ROM table](https://wikem.org/wiki/Joint_ROM_(Table)) · [Blink rate patterns (PubMed)](https://pubmed.ncbi.nlm.nih.gov/9399231/) · [Hömke, Holler & Levinson, blinks in conversation](https://pure.mpg.de/pubman/item/item_2375489_8/component/file_2404568/H%C3%B6mke_Holler_Levinson_2017.pdf)
