# The cat in TVDI - all of its current behaviour

TVDI (Amir Berger's SDR TACAN / VOR / DME / ILS airborne unit) runs this skill's web pet in its
browser GUI. `pet.js` here is TVDI's `app/web/pet.js`, copied unchanged from
amirbergerb8/TVDI `main` at 6974d3b (2026-12-28). It sits on top of this repo's
`skills/desktop-pet/assets/js/desktop-pet.js`, which TVDI uses **byte for byte unchanged** (the copy
from `main` cb9a0a2). Everything below is done from outside, by wrapping methods of the one pet's
`core` and puppet (`rig`), so it is a record of what TVDI changed, and a list of candidates for the core.

`pet.js` cannot run here by itself: it looks for TVDI's own elements (`.pet-btn`, `.compass .needle`,
`.dial-needle`, `.cdi-needle`, `.gnss-now`, `#map-box`, `#usrp-stat`, `#gnss-stat`, `#scrub-r`).
The selectors are the only TVDI-specific part.

Not related to PR #3 (cat righting in the core, branch `cat-righting`): TVDI still runs the
unchanged core and does its own fall in `pet.js` (`cat_fall`, below). If #3 is merged, TVDI drops
`cat_fall` in the same change as it copies the new core, so the cat does not turn twice.

## 1. On / off, where it lives

| What | Behaviour |
| --- | --- |
| Button | a cat button (U+1F431) left of the dark / light toggle in every view; grey when off, full colour when on |
| Start | on at every page load; `desktop-pet.js` is loaded on the first switch-on with `data-manual` (it does not start by itself) |
| Not shown | the LOC user screen (`?ui=loc`, `body.ui-loc`: no button, no pet); while a record is shown (record scroll bar in use); checked every 500 ms |
| Costume | `astronaut` by default; a costume picked by right click is kept per browser (`remember: true`) and wins |
| Theme | `setDark()` follows the page's dark / light toggle (MutationObserver on `data-theme`) |
| Perches | none (`perches: '.pet-none'`): it never stands on cards, buttons or fields, which would cover values; it lives on the window floor, on the map marker or on a needle |
| Mouse pointer | never pounces on it (it would ride on it): `aim(.., pounce = true)` becomes a walk |
| Size | one size everywhere, `SCALE` 0.6 (floor, map, needle), drawn smaller around its middle and moved down so its feet stay on the floor |
| Data | reads only the drawn arrow / needles, never device or signal data; no "gnss" skits (their jam / spoof / 1PPS labels look like real status) |
| The rest | wandering, acts, sleep, moods, picking up and throwing: the unchanged core |

## 2. Thrown, it falls as a cat (`cat_fall`)

Wraps `core.throw`, `core.grab`, `core.step` and the rig's `_airborne` / `_landed` poses.

- At the throw: faces the throw direction if |vx| > 30 px/s. Works out the highest point of the fall
  (height now + vy² / 2g, g = 2200 px/s², capped 40 px under the window top, as `keepInside`) and the
  time to the floor.
- Number of flips by that highest point, part of the window height, and the shortest fall time for it:

  | Flips | From this part of the height | And a fall of at least |
  | --- | --- | --- |
  | 5 | 85 % | 0.68 s |
  | 4 | 60 % | 0.55 s |
  | 3 | 40 % | 0.45 s |
  | 2 | 20 % | 0.32 s |
  | 1 | any | 0.25 s |
  | 0 | a shorter fall | all fours only |

- One flip (fall >= 0.45 s): turns onto its back over the first 35 % of the fall, rests on its back
  to 55 %, rights itself by 96 % (about 8 % of the height over the floor). Shorter, or 2-5 flips:
  360° x flips spread evenly to 96 %. At most 3200 °/s per flip. The canvas is turned by CSS
  `rotate` around its middle; Latex OG has no poses, it only turns.
- In the air: all fours, shoulders ahead of the hips, both hands down; eyes wide; on its back (first
  75 % of a flip) mouth "o" and the legs kick, then a grin.
- Landing: on all fours for 0.7 s, knees and elbows dip in the first 0.3 s, then it stands; never dizzy
  (`dizzy` 0 on the first frame on the floor).
- Picked up again in the air: the turn stops at once.

## 3. Follows the indicators (`map_follow`)

Wraps `core.step`, `decide`, `setOut`, `perform` and the rig's `_standing` pose. States: floor, up
(jumping to it), map, hang.

**When.** A target shown for 0.8 s: it jumps up to it (from idle, walk, sleep, crouch or an act;
an act on the floor is dropped, not waited for). The target gone for 0.8 s: it drops to the floor
with the cat fall above (`throw(0, 0)`). Picked up: back to the floor state. Moving to another view:
first down, then up to the new target.

**Jump.** A ballistic jump with the core's gravity, apex 40 px over the higher end, landing on the
spot, with the core's squash; its own act, edge and errand are cleared.

**Experiment map** (the airborne arrow `.gnss-now` inside `#map-box`):
- target only with a GNSS position (`g.lat` not "na") and with the GNSS and USRP links up (not
  "No backend" / "Disconnected" / "Not found");
- walks beside the marker, never on it: 38-52 px from the marker to the middle of the cat; closer,
  it steps away; farther, it follows at 3 x the distance, 70-260 px/s; at a map edge it goes round
  towards the map centre; always inside the map, also when the window or the map changes size;
- faces the marker when it stops; a moving marker keeps it awake; on the map it does acts only:
  no wandering, crouches, pounces or leaving (`setOut` false).

**Needles: hangs by both paws** (VOR / TACAN compass hand, DME range dial needle, LOC / GS CDI needle):
- only a needle with a value: not "na"; the DME dial in Track only (not Memory, not Search); only
  with the USRP "Connected"; not when the needle is scrolled out of view of its scroll box;
- the same grip at every needle angle: paws 14 svg units inside the tip of the compass hand / dial
  needle; on the LOC needle under the centre mark and the dots (svg y 118); on the GS needle right of
  the dots (svg x 150); paws 74 px over its feet (`HANG_DROP` of the core), at `SCALE`;
- upright, legs straight down, a little swing: body 2.4 rad/s, 2 x 1.2 px, legs 2 x 2.2 px more than
  the body; both paws stay fixed on the needle, only the body swings; smiles; never falls asleep there;
  no acts while hanging (`perform` false);
- when the needle moves it swings over to it (15 x dt per frame), not at once;
- two needles with a value (TACAN: bearing compass + range dial): jumps to the other one every 10 s.

## 4. Settings (top of `pet.js`)

| Name | Value | What |
| --- | --- | --- |
| `CHECK_MS` | 500 | record view / LOC user check while on |
| `NO_PERCH` | `.pet-none` | perch selector that matches nothing |
| `SKIN` | `astronaut` | default costume |
| `FALL_G` | 2200 px/s² | `GRAVITY` of the core |
| `FLIPS` | table above | flips by height and fall time |
| `RIGHT_U` | 0.96 | part of the fall time when it is upright again |
| `REST_S` | 0.45 s | one flip in a longer fall rests on its back |
| `SPIN_MAX` | 3200 °/s | per flip |
| `CEIL_PX` | 40 px | highest point under the window top, `keepInside` of the core |
| `PAWS_S` | 0.7 s | on all fours after a landing |
| `MARK` | `.gnss-now` | map marker |
| `NEEDLES` | see code | compass / range dial / CDI needles with a value |
| `SWITCH_S` | 10 s | jump between two needles |
| `SCALE` | 0.6 | size |
| `GRIP` | 74 px | paws over feet when hanging, `HANG_DROP` of the core |
| `HAND_IN` | 14 svg | paws inside the compass hand tip |
| `LOC_Y` | 118 svg | paws on the LOC needle |
| `SWAY` | 2.4, 1.2, 2.2 | swing: speed, body, legs |
| `LEASH` | 38, 52 px | distance to the map marker |
| `FOLLOW_V` | 70, 260 px/s | walking speed on the map |
| `FOLLOW_S` | 0.8 s | shown / gone this long before it jumps up / drops |

## 5. Candidates for the core

1. The cat fall (or PR #3's version of it), with the flip count by fall height.
2. A "follow" target: a point the pet walks beside on a leash, inside a box.
3. A "hang" target: a moving point it holds by both paws, legs down, swinging.
4. An option for no pounce on the mouse pointer.
5. A `scale` option that keeps the feet on the floor.
