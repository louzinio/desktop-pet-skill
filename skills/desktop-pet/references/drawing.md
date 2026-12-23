# Drawing him

How Latex V2 is made, and how to add to him so that it looks like him. All of it is in
`assets/python/desktop_pet/amir/`:

| File | What is in it |
| --- | --- |
| `stage.py` | the palette, his head, torso and mouths, and how a pose becomes a picture |
| `props.py` | everything he picks up |
| `costumes.py` | everything he wears |
| `acts.py`, `stunts.py` | the shows, one method each |
| `rig.py` | ordinary life: standing, walking, jumping, sleeping, the tail |

## How he is put together

He is a puppet. The head, torso, props and hats are drawn by hand, as rows of letters; the arms,
legs and tail are drawn from their joints. A **pose** is a handful of numbers (where the hips, head,
hands and feet are, how far he is turned), and a **`Look`** is everything that is not a number: which
eyes, which mouth, which ears, what he holds. An act only says which pose and look it wants at time
`t`. The rig eases towards it, so there are no in-between frames to draw.

Everything is drawn facing right on an 80 x 60 grid of 2 px cells and mirrored. `x` grows forwards
from the middle of his body, the ground is 0 and up is negative. He is redrawn 20 times a second.

## What makes it read at this size

- **Silhouette first.** Fill the sprite with one colour in your head: if it is not recognisable, no
  detail will save it.
- **One light, top left.** Highlight up and left, shade down and right, two or three tones to a
  material. The sheen is what says "latex"; keep it on the same side when he turns.
- **Nothing in or on the mouth.** Two or three stray pixels near a mouth read as food or a
  toothpick. Keep props and flying bits off the lower half of the face.
- **Keep the face big and simple.** White slanted eyes, no pupils, a wide grin. He looks with the
  tilt of his head and the whole eye, not with dots.
- **Exaggerate, then hold.** A wind-up before a blow, a stretch in the air, a squash when he lands,
  and then a beat where the joke is seen. An act with no pause is noise.
- **Something always follows through.** The tail, the ears, a hat that lifts as he falls.
- **Do not use a body letter in a prop.** The letters of `props.py` and `costumes.py` are separate
  from his, so a prop never turns red when he is angry.
- **Try it on white and on black.** White drawn with `u` or `W` gets an edge by itself; the
  adapters outline him on a dark theme.

## Look at it

```bash
python scripts/preview_skin.py --skin amir --act saw --out strip.png          # twelve moments of it
python scripts/preview_skin.py --skin amir,chef --act saw,flip --out a.gif    # moving, side by side
python scripts/preview_skin.py --out all.png --background "#FFFFFF"           # the whole wardrobe
python scripts/preview_skin.py --skin chef --check                            # mistakes, in words
```

Look at every strip before going on: at its real size, and with `--zoom 4`.

## A new prop

Add rows of letters to `PROPS`, all the same length, `.` for nothing. In an act,
`look.put(name, x, y, layer)` stands it with its middle at `x` and its bottom on `y` (layer 0 behind
him, 1 before him but under his raised hands, 2 over everything), and `look.hold(hand, name)` puts it
in his hand.
Copy an act that does what you need.

## A new act

1. Add its name and length in seconds to `ACTS`, or to `COSTUME_ACTS` if it belongs to a costume.
   Carpentry goes in `LOVES` too, which makes it come up twice as often.
2. Write `_act_<name>(self, pet, t)` in `stunts.py`: set `self.look`, return `self._pose(...)` with
   only what differs from standing. `between(t, a, b)` gives 0 to 1 over that stretch.
3. Optional: `CUES` puts a mark such as "!" over his head at a moment.
4. Never use `pet.rng` in a drawing, and never the clock of the computer: `pick` and `wander` give
   variety that comes out the same in every language.

It works on every adapter with no other change.

## A new costume

Add a `Costume` to `COSTUMES`: a hat from `PIECES`, a torso, the colours of the cloth, sleeves and
trousers, and the acts it loves. The rule of the wardrobe is that **he is still wearing the cat
suit**: the ears come through the hat, and the gloves, feet and tail stay latex. It becomes a skin by
itself, in the menus too.

Everything worn moves with him because it is drawn on the head and torso of the current pose, not
on top of the picture. `tests/test_amir.py` plays every costume through every act and fails if a
piece comes off him.

## When you are done

```bash
python scripts/rig_to_js.py      # the same drawing and motion, in JavaScript
python scripts/make_trace.py     # only if behaviour was meant to change
python scripts/bundle_js.py      # the one-file script for web pages
pytest tests/test_amir.py tests/test_scripts.py && node --test tests/js/trace.test.mjs
```

`rig_to_js.py` understands the plain Python those files are written in, and stops with a line number
at anything it does not.

## A character of your own

For something simple, copy `CAT` in `core.py`: a drawn skin is five small bodies, a palette and a
function for the face. For someone who moves like he does, copy the `amir` folder, redraw the parts
in `stage.py`, and make a `Skin` with `rig=` your puppet. `rig` is any class with `rows`, `wear` and
`step(dt, pet)`.
