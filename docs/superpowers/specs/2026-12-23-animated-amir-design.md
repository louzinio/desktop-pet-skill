# Amir Latex, animated -- design

**Why.** The pet should feel alive the moment it lands in someone's app. Today's cat always faces
the viewer, walks by swapping two feet frames, sleeps standing up with the same grin, and has a
tail of loose pixels.

**Goals**
- A second, finely drawn Amir Latex: 2 px cells instead of 4, the same size on screen (~56 x 60 px).
- Real animation: a walk that turns, anticipation / stretch / squash in a jump, a tail that follows
  the body and the mood, curling up to sleep and waking gradually, a face that changes with feeling
  and eyes that follow the cursor.
- Every existing act drawn anew, and three of its own: `mug` (pushes a mug off the edge while
  looking at you), `hang` (dangles from the edge and climbs back), `polish` (rubs the suit until it
  shines, then puts on sunglasses).
- `oops` for this skin: the suit has torn over pink heart boxers.
- A preview script that draws every pose and film strips of every act, and a short drawing guide,
  so new skins come out at this level.

**Added while building, at the owner's request**
- A sea of acts, carpentry above all; he loves wood.
- Costumes that switch like skins, all worn over the cat suit, whose every piece follows the animation.
- Never frozen: he fidgets and his tail moves whatever he is doing, asleep too.
- One line to add him to any app: `attach()`, a one-file web script, an installer, and a companion
  program for apps in other languages.
- Clawd leaves the skill. Latex V2 (`amir`) is the main pet and Latex OG (`cat`) the second.

**Non-goals.** Changing apps that already copied the pet.

**Must not change.** The original cat, which stays as its own skin ("Latex OG",
key `cat`): same pixels, same behaviour, proved by the existing reference trace.

**Constraints.** No dependencies; Python 3.10+; Qt, Tk, GTK 3 and web; the JavaScript core stays a
faithful port, checked by the trace; `frame(pet)` still returns rows of palette letters.

**Approaches**
1. Hand-drawn frames per pose -- best single stills, hundreds of rows to port and keep in step.
2. Keep 4 px cells, add frames -- safe, no room for expression, sheen or a tail.
3. *(chosen)* A small puppet: hand-drawn head, torso and hands; limbs and tail drawn from joints on
   the pixel grid; poses are numbers that ease into each other. Smooth, compact, and portable.
