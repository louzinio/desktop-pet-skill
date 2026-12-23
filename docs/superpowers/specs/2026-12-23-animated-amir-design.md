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
- `oops` for this skin: turns round with toilet paper stuck to its tail.
- A preview script that draws every pose and film strips of every act, and a short drawing guide,
  so new skins come out at this level.

**Non-goals.** Redrawing Clawd. Changing apps that already copied the pet.

**Must not change.** Clawd and the original cat, which stays as its own skin ("Amir Latex OG",
key `cat`): same pixels, same behaviour, proved by the existing reference trace.

**Constraints.** No dependencies; Python 3.10+; Qt, Tk, GTK 3 and web; the JavaScript core stays a
faithful port, checked by the trace; `frame(pet)` still returns rows of palette letters.

**Approaches**
1. Hand-drawn frames per pose -- best single stills, hundreds of rows to port and keep in step.
2. Keep 4 px cells, add frames -- safe, no room for expression, sheen or a tail.
3. *(chosen)* A small puppet: hand-drawn head, torso and hands; limbs and tail drawn from joints on
   the pixel grid; poses are numbers that ease into each other. Smooth, compact, and portable.
