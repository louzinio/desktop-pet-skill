"""The puppet itself: it is stepped along with the pet, eases a pose towards what the pet's mood
or act calls for, and redraws. Here is the everyday business of being a cat; acts.py has the shows."""

from __future__ import annotations

import math

from .acts import HANG_FROM, HANG_UNTIL, MUG_PUSHES, mug_at
from .costumes import Costume
from .stage import FRAME_S, STAND, TAIL_BONES, Look, Pose, between, compose, foot_at, nearest, pick, tail_shape, wander
from .stunts import Stunts


SPIN_MIN_S = 0.45
"""A shorter fall has no time for a turn: he only gets his feet under him."""
SPIN_ROOM = 14.0
"""How far up the picture he is drawn while he turns, so that nothing of him leaves it."""


class Rig(Stunts):
    """The puppet's state between frames. `step` it once per `Pet.step`; `rows` is what to draw."""

    def __init__(self) -> None:
        self.costume: Costume | None = None
        self.poof = 0.0
        self.pose: Pose = dict(STAND)
        self.tail = tail_shape(STAND)
        self.look = Look()
        self.clock = 0.0
        self.mood = ""
        self.since = 0.0
        self.facing = 0
        self.stride = 0.0
        self.curl = 0.0
        self.swing = 0.0
        self.swinging = 0.0
        self.sway = 0.0
        self.head_y = 0.0
        self.hat = 0.0
        self.hat_speed = 0.0
        self.wind = 0.0
        self.held = 0.0
        self.hook = 0.0
        self.sway_speed = 2.2
        self.pace = 16.0
        self.last: tuple[float, float] | None = None
        self.velocity = 0.0
        self.due = 0.0
        self.rows = compose(self.pose, self.look, self.tail)

    def wear(self, costume: Costume | None) -> None:
        """Changes his clothes, in a puff of smoke - at once, if nobody has seen him yet."""
        if costume is not self.costume:
            self.costume = costume
            self.poof = 0.5 if self.clock > 0.0 else 0.0

    def step(self, dt: float, pet) -> None:
        self.clock += dt
        self._follow(dt, pet)
        mood = pet.mood.value if pet.act is None else pet.act
        if mood != self.mood:
            self.mood, self.since = mood, 0.0
            self.due = 0.0
        else:
            self.since += dt
        self._curl(dt, pet)

        self.look = Look()
        if self.costume is not None:
            self.look.costume, self.look.pencil = self.costume, self.costume.pencil
            if self.costume.cape:
                self.look.cape = self.clock
        if self.poof > 0.0:
            self.poof = max(0.0, self.poof - dt)
            self.look.smoke = between(self.poof, 0.0, 0.3)
        self.look.twitch = pet.ear > 0.0
        self.look.sore = pet.sore > 0.0
        self.pace, self.sway_speed = 16.0, 2.2
        target = self._target(pet)
        ease = 1.0 - math.exp(-self.pace * dt)
        for key, value in target.items():
            self.pose[key] += (value - self.pose[key]) * ease
        self.sway += dt * self.sway_speed
        self._wag(dt, pet)
        self._flutter(dt, pet)

        self.due -= dt
        if self.due <= 0.0:
            self.due = FRAME_S
            breath = 1 if math.sin(self.clock * 1.3) > 0.0 else 0
            self.rows = compose(self.pose, self.look, self.tail, breath, self.facing < 0)

    # -- what carries over from frame to frame ---------------------------------------------

    def _follow(self, dt: float, pet) -> None:
        if self.facing == 0:
            self.facing = pet.facing
        elif pet.facing != self.facing:
            self._turn_round()
            self.facing = pet.facing
        if self.last is None:
            self.last = (pet.x, pet.y)
        moved = pet.x - self.last[0]
        self.last = (pet.x, pet.y)
        if pet.mood.value in ("walk", "crouch") and abs(moved) < 20.0:
            self.stride += abs(moved) / 40.0
        speed = max(-900.0, min(900.0, moved / dt)) if dt > 0.0 else 0.0
        self.velocity += (speed - self.velocity) * min(1.0, dt * 10.0)
        # A weight on a string: it lags behind, then swings past.
        pull = max(-1.0, min(1.0, -self.velocity / 300.0))
        self.swinging += ((pull - self.swing) * 70.0 - self.swinging * 5.0) * dt
        self.swing += self.swinging * dt

    def _flutter(self, dt: float, pet) -> None:
        """What he wears answers to how he moves: a hat lifts off as he drops and slaps down as
        he lands, a cape streams out behind."""
        p, fall = self.pose, pet.vy if pet.mood.value == "air" else 0.0
        head_y = p["hy"] - p["hip"] - p["lift"]
        speed = (head_y - self.head_y) / dt + fall / 2.0 if dt > 0.0 else 0.0
        self.head_y = head_y
        # Falling, the head goes from under it; otherwise it drops back on.
        self.hat_speed += (max(0.0, min(400.0, speed)) * 1.1 - self.hat * 140.0 - self.hat_speed * 14.0) * dt
        self.hat = max(0.0, min(4.0, self.hat + self.hat_speed * dt))
        if self.hat <= 0.0:
            self.hat_speed = max(0.0, self.hat_speed)
        self.look.hat = nearest(self.hat)
        blow = min(1.0, abs(self.velocity) / 130.0 + max(0.0, fall) / 700.0)
        self.wind += (max(blow, self.look.wind) - self.wind) * min(1.0, dt * 5.0)
        self.look.wind = self.wind

    def _turn_round(self) -> None:
        """He faces the other way: the same pose seen in the mirror, for the easing to turn."""
        p = self.pose
        for a, b in (("ax", "fx"), ("lx", "rx")):
            p[a], p[b] = -p[b], -p[a]
        for a, b in (("ay", "fy"), ("ly", "ry")):
            p[a], p[b] = p[b], p[a]
        p["ab"], p["fb"] = -p["fb"], -p["ab"]
        for key in ("turn", "bx", "lean", "hx"):
            p[key] = -p[key]
        self.tail = [math.pi - bone for bone in self.tail]

    def _curl(self, dt: float, pet) -> None:
        if pet.mood.value == "sleep":
            self.curl = min(1.0, self.curl + dt / 1.1)
        elif pet.mood.value in ("air", "held", "ride"):
            self.curl = 0.0
        else:
            self.curl = max(0.0, self.curl - dt / 0.55)

    def _wag(self, dt: float, pet) -> None:
        """A wave that runs down the tail, a slower one under it, and now and then a flick of the
        tip or a change of mind about where to hold it: it is never still, not even asleep."""
        rest = tail_shape(self.pose)
        t, swing = self.clock, math.radians(self.pose["tw"])
        idle = pet.mood.value in ("idle", "walk", "land") and pet.expression is None and not pet.thinking
        mind = pick(int(t / 3.7), 6) if idle else 0
        held = (0.0, 0.5, -0.25, 0.25, 0.75, 0.1)[mind] if idle else 0.0
        curl = (0.0, -0.05, 0.03, 0.12, -0.03, -0.1)[mind] if idle else 0.0
        self.held += (held - self.held) * min(1.0, dt * 3.0)
        self.hook += (curl - self.hook) * min(1.0, dt * 2.5)
        flick = (t / 1.9) % 1.0
        snap = math.sin(math.pi * flick / 0.22) if flick < 0.22 and pick(int(t / 1.9), 3) != 0 else 0.0
        for i, bone in enumerate(self.tail):
            down = i / (TAIL_BONES - 1)
            goal = rest[i] + self.held * min(1.0, i / 3.0) + self.hook * i
            goal += swing * math.sin(self.sway - i * 0.55) * (i + 2) / 6.0
            goal += 0.16 * down * math.sin(t * 1.27 - i * 0.3) + 0.1 * down * math.sin(t * 3.1 - i * 0.8)
            goal += 0.75 * snap * max(0.0, down - 0.55) * 2.0
            self.tail[i] = bone + (goal - bone) * (1.0 - math.exp(-(17.0 - i) * dt))

    # -- the pose for the moment -----------------------------------------------------------

    def _target(self, pet) -> Pose:
        if self.curl > 0.0:
            return self._sleepy(pet)
        mood = pet.mood.value
        if mood == "act":
            act = getattr(self, "_act_" + pet.act, None)
            pose = act(pet, pet.act_time) if act is not None else self._standing(pet)
            if act is None and pet.arms_raised:
                pose.update(ax=-8.0, ay=-7.0, fx=8.0, fy=-7.0)
            self._feel(pet, pose)
            return pose
        if mood == "walk":
            pose = self._walking(pet)
        elif mood == "crouch":
            pose = self._crouching(pet)
        elif mood == "air":
            pose = self._airborne(pet)
        elif mood == "land":
            pose = self._landed(pet)
        elif mood == "ride":
            pose = self._riding(pet)
        elif mood == "held":
            pose = self._held(pet)
        else:
            pose = self._standing(pet)
        self._feel(pet, pose)
        return pose

    def _gaze(self, pet) -> int:
        """Eyes to where he looks; returns -1 back, 0 at the viewer, 1 ahead."""
        ahead = pet.look() * pet.facing
        up = 0
        if pet.act is None:
            away = pet._cursor[1] - (pet.y - 40.0)
            near = abs(pet._cursor[0] - pet.x) < 500.0
            up = (1 if away > 70.0 else -1 if away < -70.0 else 0) if near else 0
        self.look.gaze = (ahead, up)
        return ahead

    def _feel(self, pet, pose: Pose) -> None:
        """The face, and whatever a feeling does to the whole body."""
        look, feeling = self.look, pet.expression
        if feeling == "angry":
            look.eyes, look.ears, look.mouth, look.red = "angry", "back", "teeth", True
            look.gaze = (0, 0)
            pose.update(tw=26.0, ta=20.0, tc=8.0)
            self.sway_speed = 11.0
        elif feeling == "sad":
            look.eyes, look.ears, look.mouth = "sad", "droop", "sad"
            look.gaze = (0, 0)
            pose["hy"] += 1.0
            pose.update(ta=-40.0, tc=2.0, tt=0.0, tw=2.0)
        elif feeling == "happy":
            look.eyes, look.mouth = "happy", "laugh"
            pose.update(ta=4.0, tc=24.0, tu=92.0, tw=16.0)
            self.sway_speed = 9.0
        elif feeling == "embarrassed":
            look.eyes, look.ears, look.mouth, look.blush = "sad", "droop", "wobble", True
        elif pet.dizzy > 0.0 and pet.mood.value in ("idle", "land"):
            look.eyes, look.mouth, look.ears = "dizzy", "wobble", "back"
        if pet.blink > 0.0 and look.eyes in ("open", "wide", "half"):
            look.eyes = "shut"
        if pet.speech:
            look.mouth = "laugh" if int(self.clock * 9.0) % 2 == 0 else "teeth"

    def _press(self, pet, pose: Pose) -> Pose:
        """The core's squash and stretch, taken by the knees and the neck: whole cells only."""
        squash = pet.squash
        if squash > 0.0:
            pose["hip"] = max(1.5, pose["hip"] - squash * 8.0)
            pose["hy"] += squash * 5.0
        else:
            pose["hip"] -= squash * 8.0
        return pose

    def _standing(self, pet) -> Pose:
        look, clock = self.look, self.clock
        ahead = self._gaze(pet)
        breath = 0.6 - 0.6 * math.sin(clock * 2.2)
        pose = self._pose(turn=0.55 * ahead, hy=breath, tw=11.0, ay=4.0 + 0.6 * breath, fy=4.0 + 0.6 * breath)
        if pet.purring:
            look.eyes, look.mouth = "happy", "smile"
            knead = math.sin(clock * 7.0)
            pose.update(hx=2.0 * ahead + 0.8 * math.sin(clock * 3.2), hy=0.5 + 0.5 * math.sin(clock * 6.4),
                        ay=3.0 + knead, fy=3.0 - knead, ax=1.0, fx=-1.0, ta=2.0, tc=26.0, tu=88.0, tt=18.0, tw=8.0)
            self.sway_speed = 7.0
            return self._press(pet, pose)
        if pet.thinking:
            look.over, look.mouth, look.gaze = "f", "smile", (1, -1)
            tap = 1.0 if math.sin(clock * 9.0) > 0.4 else 0.0
            pose.update(turn=0.4, fb=-2.5, ax=5.0, ay=3.0, ry=tap, tw=12.0)
            self._at(pose, "f", 7.0, -13.0)
            return self._press(pet, pose)
        self._idle(pet, pose)
        if pet.quiet > 12.0:
            look.mouth = "smile"
        if pet.quiet > 28.0:
            look.eyes = "half"
            pose["hy"] += 1.0
        if pet.dizzy > 0.0:
            pose.update(bx=1.6 * math.sin(clock * 6.0), hx=1.6 * math.sin(clock * 6.0 - 0.8), ta=-30.0, tc=2.0)
        return self._press(pet, pose)

    def _idle(self, pet, pose: Pose) -> None:
        """Nothing to do, and never still: his weight wanders, his eyes and his face with it, and
        every few seconds one small habit or another."""
        look, clock = self.look, self.clock
        shift = wander(clock, 1.0)
        pose.update(bx=1.1 * shift, hx=0.9 * wander(clock, 4.0) - 0.5 * shift, lean=-0.4 * shift, hip=4.0 + 0.45 * wander(clock, 7.0))
        slot, into = int(clock / 2.6), (clock / 2.6) % 1.0
        glance = pick(int(clock / 0.9), 7)
        if look.gaze == (0, 0) or abs(pet._cursor[0] - pet.x) > 500.0:
            look.gaze = ((0, 1, 1, 0, -1, 0, 1)[glance], (0, 0, -1, 0, 0, 1, 0)[glance])
        look.mouth = ("grin", "grin", "smirk", "grin", "smile", "grin", "lick")[pick(int(clock / 1.7), 7)]
        habit = pick(slot, 18)
        calm = math.sin(math.pi * into)  # in and out of the habit, so one runs into the next
        if habit == 1:  # a hand on the hip
            pose.update(bx=1.0, lean=-1.0, fx=-1.0, fy=3.0, fb=-3.5)
        elif habit == 2:  # taps his foot
            pose.update(ry=1.0 if math.sin(clock * 10.0) > 0.2 else 0.0)
        elif habit == 3:  # up on his toes, and down
            pose.update(hip=4.6 + 0.8 * math.sin(clock * 6.0), ax=-2.0, fx=2.0)
        elif habit == 4:  # an itch behind the ear
            look.over, look.ears, look.eyes = "f", "twitch", "half"
            self._at(pose, "f", 12.0 + 0.8 * math.sin(clock * 26.0), -22.0 + math.sin(clock * 26.0))
        elif habit == 5:  # whistling to himself
            look.mouth = "o"
            pose.update(hx=1.2 * math.sin(clock * 4.0), ry=1.0 if math.sin(clock * 8.0) > 0.0 else 0.0)
            drift = (clock * 0.8) % 1.0
            look.put("note", 17.0 + 2.0 * math.sin(clock * 5.0), -14.0 - 14.0 * drift, 2)
        elif habit == 6:  # a hammer, thrown and caught
            u = (clock * 1.1) % 1.0
            look.gaze, look.over = (1, -1 if 0.2 < u < 0.8 else 0), "f"
            pose.update(turn=0.4, fy=1.0 - 1.5 * math.sin(math.pi * u))
            look.toss("hammer", 14.0, -12.0 - 72.0 * u * (1.0 - u), int(u * 8.0), 1)
        elif habit == 7:  # what was that?
            side = 1.0 if into < 0.5 else -1.0
            look.gaze, look.mouth, look.ears = (int(side), 0), "smile", "up"
            pose.update(turn=0.9 * side, hip=4.8, hx=side)
        elif habit == 8:  # sniffs the air
            look.gaze, look.mouth = (1, -1), "smile"
            pose.update(turn=0.5, hy=-1.0 * calm + (0.6 if math.sin(clock * 16.0) > 0.0 else 0.0), hx=1.5 * calm)
        elif habit == 9:  # watches his own tail
            look.gaze, look.eyes, look.mouth = (-1, 1), "wide" if into > 0.5 else "open", "smile"
            pose.update(turn=-0.7, hx=-1.5 * calm, hy=0.5, ax=-3.0 - 3.0 * calm, ay=2.0 - 2.0 * calm)
        elif habit == 10:  # rubs his hands: a plan
            look.mouth, look.eyes = "smirk", "half"
            rub = 1.5 * math.sin(clock * 14.0)
            pose.update(ax=5.0, ay=2.0 + rub, fx=-4.0, fy=2.0 - rub, hy=0.8, hx=0.5 * rub)
        elif habit == 11:  # rolls his neck
            pose.update(hx=2.2 * math.sin(2.0 * math.pi * into), hy=0.6 - 0.9 * math.cos(2.0 * math.pi * into))
            look.eyes = "half"
        elif habit == 12:  # a small stretch, arms out
            look.eyes, look.mouth = ("shut", "yawn") if 0.25 < into < 0.7 else ("half", "smile")
            pose.update(ax=-1.0 - 7.0 * calm, ay=4.0 - 9.0 * calm, fx=1.0 + 7.0 * calm, fy=4.0 - 9.0 * calm, hip=4.0 + 1.6 * calm, hy=-0.8 * calm)
        elif habit == 13:  # licks a paw
            look.over, look.eyes, look.mouth = "f", "half", "lick" if math.sin(clock * 9.0) > 0.0 else "smile"
            self._at(pose, "f", 5.0, -10.0 + 0.7 * math.sin(clock * 9.0))
        elif habit == 14:  # admires his claws
            look.gaze, look.over, look.mouth = (1, 0), "f", "smirk"
            pose.update(turn=0.3, hx=-0.5)
            self._at(pose, "f", 14.0, -14.0 - calm)
        elif habit == 15:  # shadow-boxes, briefly
            jab = math.sin(clock * 15.0)
            self.pace, look.mouth, look.gaze = 36.0, "teeth", (1, 0)
            pose.update(turn=0.7, bx=jab, ax=5.0 + 4.0 * jab, ay=-1.0, fx=5.0 - 4.0 * jab, fy=-1.0, lx=-6.0, ry=0.8 * abs(jab), hip=3.6)
        elif habit == 16:  # grooves to something in his head
            groove = math.sin(clock * 7.0)
            look.eyes = "happy"
            pose.update(bx=1.8 * groove, hx=-1.2 * groove, hip=4.0 - 0.9 * abs(groove), ax=-4.0, ay=1.0 + 2.0 * groove, fx=4.0, fy=1.0 - 2.0 * groove)

    def _walking(self, pet) -> Pose:
        look, feeling = self.look, pet.expression
        self.pace = 45.0
        self._gaze(pet)
        look.gaze = (max(0, look.gaze[0]), look.gaze[1])
        angle = 2.0 * math.pi * self.stride
        bob, swing = abs(math.sin(angle)), math.cos(angle)
        reach, height, arms = 5.0, 2.4, 5.0
        pose = self._pose(turn=1.0, lean=1.0, hx=1.0, ta=10.0 + 6.0 * swing, tc=11.0, tt=-34.0)
        if feeling == "sad":
            reach, height, arms = 5.0, 1.0, 1.0
            pose.update(lean=2.0, hx=2.0, hy=1.0)
        elif feeling == "angry":
            height, arms = 3.4, 3.0
            pose.update(lean=2.0, hx=2.0)
        front, back = foot_at(self.stride, reach, height), foot_at(self.stride + 0.5, reach, height)
        pose.update(rx=front[0], ry=front[1], lx=back[0], ly=back[1], hip=4.0 + 0.9 * bob,
                    fx=-arms * swing, ax=arms * swing, fy=3.6 - abs(swing), ay=3.6 - abs(swing), fb=-0.8, ab=-0.8)
        pose["hy"] += 0.5 - 0.5 * math.cos(2.0 * angle - 0.9)
        return pose

    def _crouching(self, pet) -> Pose:
        look = self.look
        self.pace = 26.0
        self._gaze(pet)
        if not (pet.pouncing and pet.stalks):
            return self._pose(turn=0.6, hip=2.0, hy=1.5, ax=-6.0, ay=1.0, fx=-3.0, fy=3.0, ta=25.0, tc=6.0)
        # Low to the ground, eyes on it, and just before the leap - the wiggle.
        look.eyes, look.mouth, look.ears = "wide", "smile", "back"
        look.gaze = (1, look.gaze[1])
        wiggle = 1.5 * math.sin(self.clock * 24.0) if pet.timer < 0.5 else 0.0
        return self._pose(turn=1.0, hip=1.8, bx=-1.0 + wiggle, lean=2.0, hx=2.0, hy=2.0, ax=4.0, ay=3.0, fx=5.0, fy=3.0,
                          lx=-6.0, rx=2.0, ta=2.0, tc=0.0, tt=24.0, tw=16.0)

    def _thrown(self, pet) -> Pose:
        """A cat lands on its feet: over onto its back, pedalling at the air, then tucked in and
        round again, and down with all four of them reaching for the ground."""
        if pet.hurled:
            return self._hurled(pet)
        look, u = self.look, pet.fall
        self.pace = 24.0
        look.eyes = "wide"
        if pet.fall_s < SPIN_MIN_S:
            return self._pose(turn=1.0, hip=7.0, bx=-5.0, lean=9.0, hx=3.0, hy=-2.0, ax=1.0, ay=11.0, fx=2.0, fy=11.0,
                              lx=-13.0, rx=-4.0, ta=60.0, tc=10.0, tw=14.0)
        look.spin = 180.0 * between(u, 0.05, 0.38) + 180.0 * between(u, 0.48, 0.86)
        if look.spin >= 360.0:
            look.spin = 0.0
        # Legs out on his back, in as he whips round, out again for the ground.
        tuck = between(u, 0.05, 0.2) - between(u, 0.26, 0.4) + between(u, 0.5, 0.6) - between(u, 0.7, 0.86)
        flail = between(u, 0.0, 0.1) - between(u, 0.68, 0.86)
        beat = self.clock * 21.0
        near, far, slow = math.sin(beat), math.cos(beat), math.sin(self.clock * 9.0)
        if u < 0.3:
            look.mouth, look.ears = "o", "back"
        elif u < 0.5:  # on his back: which way is down?
            look.mouth, look.ears = "wobble", "droop"
            look.gaze = (1 if slow > 0.0 else -1, 0)
        elif u < 0.74:  # got it
            look.eyes, look.mouth, look.ears = "angry", "teeth", "back"
        else:
            look.eyes, look.mouth = "open", "grin"
        lift = SPIN_ROOM * (between(u, 0.0, 0.05) - between(u, 0.6, 0.95))
        return self._pose(turn=1.0 - 0.7 * flail * abs(slow), hip=7.0 - 3.0 * tuck, bx=-5.0 + 3.0 * tuck, lean=9.0 - 6.0 * tuck + flail * slow,
                          hx=3.0 - 2.0 * tuck + 1.5 * flail * slow, hy=-2.0 + 3.0 * tuck + flail * far,
                          ax=1.0 + 5.0 * flail * near, ay=11.0 - 5.0 * tuck + 2.5 * flail * far,
                          fx=2.0 - 5.0 * flail * near, fy=11.0 - 5.0 * tuck - 2.5 * flail * far,
                          lx=-13.0 + 8.0 * tuck + 3.5 * flail * far, ly=flail * (2.0 + 2.0 * near),
                          rx=-4.0 + 5.0 * tuck - 3.5 * flail * far, ry=flail * (2.0 - 2.0 * near),
                          lift=lift, ta=60.0 - 70.0 * flail * slow, tc=10.0 + 8.0 * tuck, tw=14.0 + 14.0 * flail)

    def _hurled(self, pet) -> Pose:
        """Too fast for any cat: head over heels, arms and legs everywhere, and down on his head."""
        look, u = self.look, pet.fall
        self.pace = 30.0
        turns = 180.0 + 360.0 * math.floor(pet.fall_s / 0.5)
        look.spin = turns * min(1.0, u / 0.92) % 360.0
        look.ears = "back"
        look.eyes = "wide" if math.sin(self.clock * 11.0) > -0.3 else "wince"
        look.mouth = "o" if math.sin(self.clock * 8.0) > 0.0 else "wobble"
        beat = self.clock * 27.0
        near, far = math.sin(beat), math.cos(beat)
        lift = SPIN_ROOM * (between(u, 0.0, 0.05) - between(u, 0.9, 1.0))
        return self._pose(hip=6.0, hx=1.5 * near, hy=far, bx=far, ax=-6.0 + 2.0 * near, ay=-1.0 + 6.0 * far, fx=6.0 + 2.0 * far,
                          fy=-1.0 - 6.0 * near, lx=-6.0 + 3.0 * near, ly=1.5 + 1.5 * far, rx=6.0 + 3.0 * far, ry=1.5 - 1.5 * near,
                          lift=lift, ta=30.0 + 40.0 * near, tc=8.0, tw=26.0)

    # -- down again: core.py's LANDINGS, and the one that is not a landing ---------------------

    def _touchdown(self, pet) -> Pose:
        t = self.since
        self.pace = 34.0
        if pet.touchdown == "pushups":
            return self._land_pushups(t)
        if pet.touchdown == "hero":
            return self._land_hero(t)
        if pet.touchdown == "roll":
            return self._land_roll(t)
        if pet.touchdown == "stick":
            return self._land_stick(t)
        if pet.touchdown == "crash":
            return self._land_crash(t)
        # On all fours: knees and elbows take it, and he comes up again.
        dip = 1.0 - between(t, 0.0, 0.3)
        self.look.eyes = "half" if dip > 0.5 else "open"
        return self._pose(turn=1.0, hip=7.0 - 3.0 * dip, bx=-5.0, lean=9.0, hx=3.0, hy=-2.0 + 2.0 * dip, ax=1.0, ay=11.0 - 3.0 * dip,
                          fx=2.0, fy=11.0 - 3.0 * dip, lx=-13.0, rx=-4.0, ta=45.0, tc=8.0, tw=10.0)

    def _dust(self, t: float, x: float, seconds: float = 0.45) -> None:
        """What a landing kicks up, to both sides of ``x``."""
        if t < seconds:
            u = t / seconds
            for i in range(8):
                side = 1.0 if i % 2 == 0 else -1.0
                self.look.bits.append((x + side * (8.0 + (6.0 + 2.0 * i) * u), min(-1.0, -1.0 - (2.0 + i % 3 * 2.0) * 4.0 * u * (1.0 - u)), "w"))

    def _land_pushups(self, t: float) -> Pose:
        """Since he is down there anyway: three of them, the last one hard work."""
        look = self.look
        self._dust(t, 0.0)
        beat = max(0.0, t - 0.25) / 0.7
        down = 0.5 - 0.5 * math.cos(2.0 * math.pi * beat) if beat < 3.0 else 0.0
        if t < 0.25:
            down = 1.0 - t / 0.25
        look.eyes = "wince" if down > 0.6 else "angry"
        look.mouth = "teeth" if beat < 3.0 else "laugh"
        look.gaze = (0, 0)
        shake = 0.5 * math.sin(self.clock * 40.0) if 2.0 < beat < 3.0 else 0.0
        if beat > 1.0:
            drop = (self.clock * 1.6) % 1.0
            look.bits.append((22.0 + 5.0 * drop, min(-1.0, -24.0 - 8.0 * drop + 26.0 * drop * drop), "a"))
            look.bits.append((22.0 + 5.0 * drop, min(-1.0, -23.0 - 8.0 * drop + 26.0 * drop * drop), "a"))
        if beat >= 3.0:
            look.eyes = "happy"
        # Straight as a plank from his heels to his shoulders, and only the elbows bend.
        return self._pose(turn=1.0, hip=6.5 - 4.5 * down + shake, bx=-7.0, lean=11.0, hx=4.0, hy=-1.0, ax=1.0, ay=10.5 - 4.5 * down,
                          ab=-3.0 * down, fx=2.0, fy=10.5 - 4.5 * down, fb=-3.0 * down, lx=-16.0, rx=-13.0, ta=20.0, tc=6.0, tw=6.0)

    def _land_hero(self, t: float) -> Pose:
        """One knee, one fist on the ground, the other arm out behind - and then he looks up."""
        look = self.look
        self._dust(t, 0.0, 0.6)
        up = between(t, 0.45, 0.65)
        look.mouth = "smirk" if up > 0.5 else "smile"
        look.eyes = "angry" if up > 0.5 else "shut"
        look.gaze = (1, 0)
        if 0.65 < t < 0.95:
            look.sparkles.append((17, -24, 2))
        return self._pose(turn=0.8, hip=2.0, bx=-2.0, lean=5.0, hx=2.0, hy=3.0 - 4.0 * up, ax=-10.0, ay=-5.0, fx=3.0, fy=6.5, fb=-1.0,
                          lx=-10.0, rx=5.0, ta=35.0, tc=6.0, tw=8.0)

    def _land_roll(self, t: float) -> Pose:
        """Tucks his head in and takes it over his shoulder; up again, and what was all the fuss?"""
        look = self.look
        self._dust(t, 0.0)
        if t < 0.75:
            look.spin = 360.0 * between(t, 0.08, 0.72)
            if look.spin >= 360.0:
                look.spin = 0.0
            look.settle, look.eyes, look.mouth, look.ears = True, "shut", "smile", "back"
            return self._pose(turn=0.6, hip=1.5, hy=3.0, lean=1.0, ax=3.0, ay=5.0, fx=2.0, fy=5.0, lx=-3.0, rx=4.0,
                              lift=SPIN_ROOM, ta=-10.0, tc=22.0, tw=2.0)
        self.pose["lift"] = 0.0
        return self._ta_da(t - 0.75)

    def _land_stick(self, t: float) -> Pose:
        """Both feet together, like a gymnast: the knees give, he nearly goes over, and he has it."""
        look = self.look
        self._dust(t, 0.0)
        if t < 0.25:
            look.eyes, look.mouth = "wince", "teeth"
            return self._pose(hip=1.5, hy=2.0, ax=-7.0, ay=1.0, fx=7.0, fy=1.0, lx=-4.0, rx=4.0, ta=30.0, tc=6.0)
        if t < 0.65:
            tip = math.sin((t - 0.25) * 16.0)
            look.eyes, look.mouth, look.ears = "wide", "wobble", "back"
            return self._pose(hip=3.0, bx=1.5 * tip, lean=2.0 * tip, hx=1.5 * tip, ax=-8.0, ay=-1.0 + 4.0 * tip, fx=8.0, fy=-1.0 - 4.0 * tip,
                              lx=-4.0, rx=4.0, ta=20.0 + 30.0 * tip, tc=5.0, tw=20.0)
        return self._ta_da(t - 0.65)

    def _ta_da(self, t: float) -> Pose:
        self.look.eyes, self.look.mouth, self.look.gaze = "happy", "laugh", (0, 0)
        if 0.1 < t < 0.4:
            self.look.sparkles.append((-19, -30, 1))
            self.look.sparkles.append((19, -32, 2))
        return self._pose(hip=5.0, hy=-1.0, ax=-13.0, ay=-8.0, fx=13.0, fy=-8.0, lx=-3.0, rx=3.0, ta=4.0, tc=22.0, tw=14.0)

    def _land_crash(self, t: float) -> Pose:
        """On his head, legs in the air; over he goes, flat out; and up again, seeing stars."""
        look = self.look
        self._dust(t, 0.0, 0.6)
        look.ears, look.mouth = "back", "wobble"
        if t >= 2.4:
            self.pose["lift"] = 0.0
            sway = math.sin(self.clock * 6.0)
            return self._pose(hip=2.0, bx=1.6 * sway, hx=1.6 * math.sin(self.clock * 6.0 - 0.8), hy=1.0, ax=-5.0, ay=2.0, fx=5.0, fy=2.0,
                              lx=-6.0, rx=6.0, ta=-30.0, tc=2.0)
        look.settle = True
        over = between(t, 0.55, 0.8)
        look.spin = 180.0 + 90.0 * over + 90.0 * between(t, 1.9, 2.35)
        if look.spin >= 360.0:
            look.spin = 0.0
        if t < 0.6:
            look.mouth = "teeth"
        twitch = math.sin(self.clock * 24.0) if t < 0.6 or 1.2 < t < 1.45 else 0.0
        crushed = 1.0 - between(t, 0.0, 0.18)
        return self._pose(hip=6.0 - 4.0 * crushed, hy=4.0 * crushed, ax=-7.0, ay=1.0 + 4.0 * over, fx=7.0, fy=1.0 + 4.0 * over,
                          lx=-6.0 - 3.0 * over + 2.0 * twitch, rx=6.0 + 3.0 * over + 2.0 * twitch,
                          lift=SPIN_ROOM, ta=10.0 + 75.0 * over, tc=2.0 - 2.0 * over, tw=4.0)

    def _airborne(self, pet) -> Pose:
        if pet.fall is not None:
            return self._thrown(pet)
        look, vy = self.look, pet.vy
        self.pace = 22.0
        self._gaze(pet)
        turn = 0.8 if abs(pet.vx) > 30.0 else 0.0
        flutter = math.sin(self.clock * 30.0)
        if vy < -140.0:
            look.mouth = "laugh" if pet.pouncing else "grin"
            return self._pose(turn=turn, hip=6.5, hy=-1.0, lean=1.0 * turn, ax=-2.0, ay=-6.0, fx=6.0, fy=-6.0,
                              lx=-5.0, ly=0.0, rx=-1.0 if turn else 4.0, ry=1.0, ta=-10.0, tc=1.0)
        if vy < 260.0:
            look.ears = "up"
            return self._pose(turn=turn, hip=6.0, ax=-6.0, ay=-1.0, fx=7.0, fy=-2.0, lx=-4.0, ly=3.0, rx=3.0, ry=3.0,
                              ta=0.0, tc=8.0)
        fast = vy > 1100.0
        look.eyes = "wide"
        look.mouth = "o" if fast else "grin"
        if pet.pouncing:
            look.mouth = "laugh"
            return self._pose(turn=1.0, hip=6.0, lean=2.0, ax=9.0, ay=-1.0, fx=8.0, fy=-3.0, lx=-5.0, ly=2.0, rx=-2.0,
                              ry=1.0, ta=26.0, tc=12.0, tu=80.0)
        return self._pose(turn=turn * 0.6, hip=6.0, ax=-7.0, ay=-5.0 + flutter, fx=7.0, fy=-5.0 - flutter,
                          lx=-5.0, ly=1.0 + 0.6 * flutter, rx=5.0, ry=1.0 - 0.6 * flutter, ta=30.0, tc=16.0, tu=95.0, tw=12.0)

    def _landed(self, pet) -> Pose:
        if pet.touchdown is not None:
            return self._touchdown(pet)
        look = self.look
        self.pace = 38.0
        self._gaze(pet)
        pose = self._pose(ax=-5.0, ay=2.0, fx=5.0, fy=2.0, lx=-6.0, rx=6.0, ta=30.0, tc=8.0)
        if pet.dizzy > 0.0:
            sway = math.sin(self.clock * 6.0)
            pose.update(hip=2.0, bx=1.6 * sway, hx=1.6 * math.sin(self.clock * 6.0 - 0.8), hy=1.0, ta=-30.0, tc=2.0)
            return pose
        if self.since < 0.12:
            look.eyes = "wince" if pet.vy_at_landing > 900.0 else "half"
        return self._press(pet, pose)

    def _riding(self, pet) -> Pose:
        """Surfing the cursor: knees bent, arms out, leaning into it."""
        look, clock = self.look, self.clock
        look.mouth = "laugh"
        look.eyes = "wide" if abs(self.velocity) > 500.0 else "open"
        lean = max(-3.0, min(3.0, self.swing * 3.0 * pet.facing))
        wobble = math.sin(clock * 8.0)
        return self._pose(turn=0.5, hip=3.0, lean=lean, hx=lean * 0.6, lx=-6.0, rx=6.0, ax=-8.0, ay=-1.0 + wobble,
                          fx=8.0, fy=-1.0 - wobble, ta=25.0 + 20.0 * self.swing * pet.facing, tc=5.0, tw=18.0)

    def _held(self, pet) -> Pose:
        """By the scruff: everything hangs, and swings after the hand."""
        look, t = self.look, self.since
        swing = max(-5.0, min(5.0, self.swing * 5.0 * pet.facing))
        kick = math.sin(self.clock * 16.0) if t % 2.4 < 0.7 else 0.0
        look.ears = "back"
        look.eyes = "wide" if t < 1.0 else "half"
        look.mouth = "o" if t < 0.5 else "wobble"
        return self._pose(hip=6.0, bx=swing * 0.4, lean=-swing * 0.4, lx=-3.0 + swing + kick, ly=0.4 + kick, rx=3.0 + swing + kick,
                          ry=0.4 - kick, ax=-2.0 + swing * 0.6, ay=5.0, fx=2.0 + swing * 0.6, fy=5.0,
                          ta=-24.0, tc=17.0, tw=10.0)

    def _sleepy(self, pet) -> Pose:
        """Down to sit, round into a ball - and back up the same way on waking."""
        look, u = self.look, self.curl
        waking = pet.mood.value != "sleep"
        look.mouth = "smile"
        look.eyes = "half" if waking or u < 0.25 else "shut"
        if u < 0.4:
            look.ears = "up" if waking else "droop"
            return self._pose(hip=1.5, hy=1.0 + 2.0 * between(u, 0.1, 0.4), lx=-7.0, rx=7.0, ax=0.0, ay=4.0, fx=0.0,
                              fy=4.0, ta=-20.0, tc=6.0)
        look.view = "ball"
        look.mouth = "nap" if u > 0.7 else "smile"
        rise = math.sin(self.clock * 1.3 - 0.6) > 0.0
        self.pace = 12.0
        return self._pose(hy=-5.0 * (1.0 - between(u, 0.6, 0.95)) - (1.0 if rise and u >= 1.0 else 0.0))

    # -- the acts ----------------------------------------------------------------------------

    def _act_yawn(self, pet, t: float) -> Pose:
        look = self.look
        wide = t < 0.9
        look.mouth, look.eyes = ("yawn", "shut") if wide else ("smile", "half")
        pose = self._pose(hip=4.5 if wide else 3.0, hy=-1.0 if wide else 1.0, tw=2.0)
        if wide:
            look.over = "f"
            self._at(pose, "f", 7.0, -15.0)
        return pose

    def _act_wave(self, pet, t: float) -> Pose:
        look = self.look
        look.mouth, look.over = "laugh", "f"
        look.gaze = (self._gaze(pet), 0)
        self.pace = 40.0
        pose = self._pose(turn=0.2, hx=-1.5, lean=-0.5, fb=2.0, ta=6.0, tc=16.0, tw=16.0)
        self._at(pose, "f", 17.0 + 3.0 * math.sin(t * 17.0), -20.0 + abs(math.sin(t * 17.0)))
        return pose

    def _act_look(self, pet, t: float) -> Pose:
        ahead = self._gaze(pet)
        self.look.mouth = "smile"
        return self._pose(turn=1.0 * ahead, hx=1.0 * ahead, hip=4.6, ax=-1.0, fx=1.0)

    def _act_groom(self, pet, t: float) -> Pose:
        """Sitting: licks the glove, then rubs it over an ear."""
        look, u = self.look, t % 1.3
        look.bareheaded = True
        look.over = "f"
        pose = self._pose(hip=1.5, lx=-7.0, rx=7.0, ax=1.0, ay=4.0, ta=-4.0, tc=9.0)
        if u < 0.65:
            look.mouth = "lick" if int(t * 9.0) % 2 == 0 else "smile"
            look.eyes = "half"
            self._at(pose, "f", 4.0, -9.0 + 0.8 * math.sin(t * 28.0))
        else:
            look.mouth, look.eyes, look.ears = "smile", "shut", "twitch"
            rub = math.sin((u - 0.65) / 0.65 * math.pi * 2.0)
            pose["hx"] = -1.0
            self._at(pose, "f", 11.0, -19.0 - 3.0 * rub)
        return pose

    def _act_stretch(self, pet, t: float) -> Pose:
        look = self.look
        if t < 1.3:
            up = between(t, 0.0, 0.5)
            shake = 0.6 * math.sin(t * 40.0) if t > 0.6 else 0.0
            look.mouth, look.eyes = "yawn", "shut"
            return self._pose(hip=4.0 + 3.0 * up, hy=-1.0 * up, hx=shake, ax=-8.0, ay=-15.0 * up, fx=8.0, fy=-15.0 * up,
                              ab=-2.0, fb=2.0, lx=-4.0, rx=4.0, ta=6.0, tc=26.0, tu=86.0, tw=3.0)
        look.mouth, look.eyes = "smile", "happy"
        return self._pose(hip=3.2, bx=math.sin(t * 34.0), hx=-math.sin(t * 34.0))

    def _act_chase(self, pet, t: float) -> Pose:
        look = self.look
        self.pace = 40.0
        look.eyes, look.mouth = "wide", "laugh"
        look.gaze = (-1, 1)
        run = t * 3.2
        front, back = foot_at(run, 5.0, 3.0), foot_at(run + 0.5, 5.0, 3.0)
        return self._pose(turn=0.6, hip=3.4, lean=-1.5, hx=-2.0, hy=1.0, rx=front[0], ry=front[1], lx=back[0], ly=back[1],
                          ax=-7.0, ay=1.0, fx=-5.0, fy=3.0, ta=4.0, tc=18.0, tu=110.0, tw=10.0)

    def _act_fly(self, pet, t: float) -> Pose:
        look, at = self.look, pet.fly_at
        if at is not None:
            across = at[0] * pet.facing
            look.gaze = (0 if abs(across) < 8.0 else 1 if across > 0 else -1, -1)
            look.mouth, look.ears = "smile", "up"
            ready = between(t, 2.4, 2.9)
            return self._pose(turn=max(-1.0, min(1.0, across / 30.0)), hx=max(-1.5, min(1.5, across / 16.0)), hy=-1.0 + 2.0 * ready,
                              hip=4.0 - 2.0 * ready, ax=-3.0 * ready - 1.0, tw=14.0)
        self.pace = 40.0
        swat = t < 3.3
        look.eyes, look.mouth, look.over = ("angry", "laugh", "f") if swat else ("happy", "grin", "")
        if swat:
            return self._pose(hip=6.0, lift=2.0, lean=1.0, fx=7.0, fy=-13.0, ax=-6.0, ay=1.0, ta=-30.0, tc=6.0)
        return self._pose(hip=4.0, ax=2.0, ay=2.0, fx=-2.0, fy=2.0, ta=4.0, tc=22.0, tu=92.0)

    def _act_sneeze(self, pet, t: float) -> Pose:
        look = self.look
        if t < 0.8:
            build = between(t, 0.0, 0.7)
            look.eyes, look.mouth, look.ears = "shut" if t > 0.3 else "half", "yawn" if t > 0.4 else "o", "back"
            return self._pose(turn=0.6, hip=4.0 + 1.5 * build, hx=-2.0 * build, hy=-2.0 * build, lean=-1.0 * build, ax=-3.0, ay=2.0)
        self.pace = 60.0
        look.eyes, look.mouth, look.ears = "wince", "wobble", "back"
        fade = between(t, 0.95, 1.3)
        return self._pose(turn=0.8, hip=2.5 + 1.5 * fade, lean=2.0 - 2.0 * fade, hx=4.0 - 4.0 * fade, hy=3.0 - 3.0 * fade,
                          ax=-5.0, ay=1.0, fx=-1.0, fy=4.0, ta=10.0, tc=30.0, tu=80.0)

    def _act_sit(self, pet, t: float) -> Pose:
        """Sits and swings its feet."""
        look = self.look
        ahead = self._gaze(pet)
        look.mouth = "smile"
        swing = math.sin(t * 5.0)
        return self._pose(hip=1.5, turn=0.5 * ahead, lx=-7.0, rx=7.0, ly=max(0.0, 1.6 * swing), ry=max(0.0, -1.6 * swing),
                          ax=-2.0, ay=3.0, fx=2.0, fy=3.0, hx=0.8 * math.sin(t * 2.5), hy=0.5 + 0.5 * math.sin(t * 5.0), ta=-4.0,
                          tc=8.0, tw=14.0)

    def _act_saw(self, pet, t: float) -> Pose:
        look = self.look
        self.pace = 40.0
        look.over = "f"
        if t < 0.8:
            look.gaze = (1, 1)
            return self._pose(turn=0.8, hip=3.0 + 1.0 * between(t, 0.0, 0.8), ax=8.0, ay=3.0, fx=5.0, fy=3.0)
        if t >= 4.4:
            look.mouth, look.eyes, look.over = "laugh", "happy", ""
            return self._pose(hip=5.0, ax=-7.0, ay=-7.0, fx=7.0, fy=-7.0, ta=4.0, tc=24.0, tu=92.0, tw=16.0)
        stroke = math.sin((t - 0.8) * 14.0)
        look.gaze, look.mouth, look.eyes = (1, 1), "teeth", "half"
        pose = self._pose(turn=0.8, lean=1.0 + 0.7 * stroke, hx=1.0, hip=3.6, lx=-6.0, rx=4.0, hy=0.5 - 0.5 * stroke)
        self._at(pose, "a", 9.0, -5.0)
        self._at(pose, "f", 8.0 + 3.5 * stroke, -9.0)
        return pose

    def _act_oops(self, pet, t: float) -> Pose:
        """Turns round, none the wiser, with the seat of his suit torn and his boxers out."""
        look = self.look
        if t < 0.3:
            return self._pose(turn=1.0)
        if t < 1.9:
            look.view = "back"
            wiggle = math.sin(t * 11.0)
            return self._pose(bx=1.2 * wiggle, hx=-1.2 * wiggle, ax=-2.0, ay=3.0, fx=2.0, fy=3.0, ab=-2.0, fb=2.0, ta=2.0, tc=17.0,
                              tw=14.0)
        look.gaze = (-1, 1)
        pose = self._pose(hip=3.0, hy=1.0, lx=-3.0, rx=3.0, hx=0.5 * math.sin(t * 24.0), ta=-60.0, tc=6.0, tw=2.0)
        if t > 2.2:
            look.over = "af"
            self._at(pose, "a", -11.0, -11.0)
            self._at(pose, "f", 11.0, -11.0)
        return pose

    def _act_mug(self, pet, t: float) -> Pose:
        """Pushes it over the edge, a nudge at a time, looking you in the eye."""
        look = self.look
        fallen = t - MUG_PUSHES[-1]
        if fallen > 0.9:
            look.mouth, look.gaze = "o", (-1, -1)
            return self._pose(turn=-0.4, hx=0.6 * math.sin(t * 6.0), ax=2.0, ay=4.0, fx=-2.0, fy=4.0, tw=12.0)
        if fallen > 0.3:
            look.eyes, look.ears, look.mouth = ("wince", "back", "teeth") if fallen < 0.6 else ("wide", "up", "smile")
            return self._pose(turn=0.6, hip=3.2, ax=-3.0, ay=2.0, fx=2.0, fy=2.0)
        self.pace = 24.0
        nudge = 0.0
        for at in MUG_PUSHES:
            nudge = max(nudge, between(t, at - 0.25, at) - between(t, at + 0.12, at + 0.4))
        if t < 0.7:
            look.gaze, look.mouth = (1, 1), "smile"
            return self._pose(turn=0.9, lean=1.0, hx=1.0, tw=12.0)
        look.gaze, look.mouth = (0, 0), "smirk"
        pose = self._pose(turn=0.25, lean=0.6 + 0.8 * nudge, tw=20.0, tt=20.0)
        # The hand goes where the mug is; the mug only moves while it is pushed.
        self._at(pose, "f", 7.0 + mug_at(t)[0] / 2.0 * nudge * 0.45, -5.0)
        return pose

    def _act_hang(self, pet, t: float) -> Pose:
        look, clock = self.look, self.clock
        if t < 0.5:
            look.gaze, look.mouth = (1, 1), "smile"
            return self._pose(turn=1.0, lean=2.0, hx=2.0, hy=1.0, hip=3.4, ax=-6.0, ay=0.0)
        if t > HANG_UNTIL + 0.75:
            look.eyes, look.mouth, look.over = "happy", "laugh", "f"
            pose = self._pose(turn=0.0, fx=1.0, fy=-2.0)
            self._at(pose, "f", 8.0, -21.0)
            return pose
        self.pace = 34.0
        climbing = t > HANG_UNTIL
        kick = math.sin(clock * (26.0 if climbing else 7.0))
        swing = 0.0 if climbing else 1.6 * math.sin(t * 3.4)
        if t < HANG_FROM + 0.5:
            look.eyes, look.mouth, look.ears = "wide", "o", "back"
        elif climbing:
            look.eyes, look.mouth = "wince", "teeth"
        else:
            look.gaze = (0, 0) if t % 2.0 < 1.0 else (-1, -1)
            look.mouth = "wobble" if t < 2.6 else "grin"
        pose = self._pose(turn=-0.25, hip=6.0, bx=swing, lean=-swing * 0.5, lx=-3.0 + swing + kick, ly=max(0.0, 1.5 * kick),
                          rx=3.0 + swing + kick, ry=max(0.0, -1.5 * kick), ta=-22.0, tc=17.0, tw=14.0)
        if pet.edge is not None:
            corner_x, corner_y = (pet.edge[0] - pet.x) * pet.facing / 2.0, (pet.edge[1] - pet.y) / 2.0
            self._at(pose, "a", max(-26.0, corner_x - 5.0), max(-46.0, corner_y))
            self._at(pose, "f", max(-26.0, corner_x - 1.0), max(-46.0, corner_y))
        return pose

    def _act_polish(self, pet, t: float) -> Pose:
        look = self.look
        look.bareheaded = True
        if t < 0.5:
            look.mouth, look.eyes, look.over, look.cloth = "o", "half", "f", True
            pose = self._pose(hy=0.5)
            self._at(pose, "f", 5.0, -9.0)
            return pose
        if t < 2.6:
            look.mouth, look.gaze, look.eyes = "smile", (0, 1), "open"
            look.gleam, look.cloth = (t % 1.05) / 1.05, True
            angle = t * 15.0
            pose = self._pose(hx=0.7 * math.sin(angle), hy=0.5)
            self._at(pose, "f", 1.0 + 3.5 * math.cos(angle), -7.0 + 1.6 * math.sin(angle))
            return pose
        for start, x, y in ((2.6, -9, -25), (2.9, 12, -18), (3.2, -6, -8), (3.9, 6, -23)):
            age = t - start
            if 0.0 <= age < 0.4:
                look.sparkles.append((x, y, 1 if age < 0.1 or age > 0.3 else 2))
        look.mouth = "smirk"
        if t >= 3.0:
            look.shades = between(t, 3.0, 3.35)
        cool = between(t, 3.3, 3.6)
        look.over = "f" if t >= 3.3 else ""
        pose = self._pose(hip=4.0, lean=-0.6 * cool, turn=0.25 * cool, ax=5.0 * cool - 1.0, ay=4.0 - cool, tw=12.0)
        if cool > 0.0:
            self._at(pose, "f", 7.0, -13.0 + 2.0 * (1.0 - cool))
            pose["fb"] = -3.0
        return pose


