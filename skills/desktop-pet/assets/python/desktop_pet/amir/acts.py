"""His shows: the workshop he cannot stay out of, the showing off, the plain nonsense - and what
each costume makes him do. An act is a method: seconds in, pose out, with props on the side."""

from __future__ import annotations

import math

from .stage import ROWS, STAND, Look, Pose, between, foot_at, nearest

ACTS: dict[str, float] = {
    "mug": 5.2, "hang": 5.0, "polish": 4.6,
    "hammer": 5.4, "plane": 5.0, "carve": 6.0, "build": 6.4, "measure": 4.6, "drill": 4.8,
    "ninja": 4.0, "box": 6.0, "dance": 5.0, "flip": 1.9, "juggle": 5.0, "coffee": 5.2, "skate": 5.4, "hero": 5.0,
    "chop": 5.0, "guitar": 5.0, "surf": 5.4, "yarn": 4.8, "umbrella": 5.0, "laser": 4.8, "lift": 4.8, "gum": 4.4, "ghost": 4.6,
    "pogo": 4.2,
}
"""His own, besides everyone's: trouble at an edge, then the workshop, then showing off."""
COSTUME_ACTS: dict[str, float] = {
    "moon": 5.2, "balloon": 5.6, "pancake": 5.0, "zap": 4.8, "potion": 5.2, "treasure": 5.4, "spell": 5.0, "lasso": 5.0,
    "gift": 5.0, "duel": 5.0, "search": 4.6,
}
"""What a costume is for: he does these by himself only while he wears it, or whenever asked."""
LOVES = ("saw", "hammer", "plane", "carve", "build", "measure", "drill", "chop", "guitar")
"""Woodwork, which he gets up to twice as often as anything else."""
ROLLS = {"skate": (170.0, 0.3, 4.9)}
CUES: dict[str, tuple[tuple[float, str], ...]] = {
    "mug": ((3.45, "!"), (4.1, "♪")), "hang": ((0.7, "!"),), "polish": ((3.6, "heart"),),
    "hammer": ((3.05, "!"),), "plane": ((4.2, "♪"),), "carve": ((4.6, "heart"),),
    "build": ((4.7, "♪"), (5.3, "♪")), "measure": ((2.3, "!"),), "drill": ((1.6, "!"), (3.4, "?")),
    "ninja": ((1.7, "?"),), "box": ((4.6, "!"),), "dance": ((0.5, "♪"), (1.5, "♪"), (2.5, "♪"), (3.5, "♪")),
    "juggle": ((4.05, "!"),), "coffee": ((2.0, "!"),), "hero": ((4.2, "heart"),),
    "chop": ((2.9, "!"),), "guitar": ((4.7, "heart"),), "yarn": ((3.0, "!"),), "umbrella": ((3.4, "!"),), "gum": ((3.3, "!"),),
    "laser": ((3.4, "?"),), "lift": ((4.05, "!"),), "ghost": ((1.8, "!"),), "moon": ((4.3, "♪"),), "balloon": ((3.9, "!"),),
    "pancake": ((4.0, "heart"),), "zap": ((1.6, "!"),), "potion": ((2.2, "?"),), "treasure": ((3.5, "!"), (4.4, "heart")),
    "lasso": ((2.6, "?"),), "gift": ((2.4, "!"), (3.6, "heart")), "duel": ((4.0, "♪"),), "search": ((3.0, "!"),),
}
"""The marks that go up over his head during an act, and when."""
HAMMER_HITS = (0.9, 1.5, 2.1, 2.7)
"""The last one is his thumb."""
SKATE_HOPS = (1.5, 3.4)
HANG_DROP, HANG_OUT = 74.0, 20.0
"""How far below the edge, and beyond it, his feet are while he dangles (px)."""
HANG_FROM, HANG_UNTIL = 0.9, 3.9
MUG_PUSHES = (1.5, 2.3, 3.0)
"""When he nudges the mug; the last one sends it over."""


def mug_at(t: float) -> tuple[float, float, float]:
    """Where the mug of a "mug" act is, ``t`` seconds in: from his feet, the way he faces, and
    how solid. A nudge at a time, then over the edge."""
    x = 24.0
    for i, at in enumerate(MUG_PUSHES):
        x += (6.0, 6.0, 14.0)[i] * between(t, at - 0.15, at + 0.05)
    fall = t - MUG_PUSHES[-1] - 0.05
    if fall <= 0.0:
        return x, -7.5, min(1.0, t / 0.3)
    return x + 40.0 * fall, -7.5 + 500.0 * fall * fall, max(0.0, 1.0 - max(0.0, fall - 0.3) * 6.0)


class Shows:
    """The acts a `Rig` can put on, kept apart from the everyday business of being a cat."""

    look: Look
    pace: float
    sway_speed: float

    def _pose(self, **joints: float) -> Pose:
        return {**STAND, **joints}

    def _at(self, pose: Pose, hand: str, x: float, y: float) -> None:
        """Puts a hand ("a" back, "f" front) at a place in the frame rather than off its shoulder."""
        side = abs(pose["turn"])
        reach = 7.0 - 1.5 * side
        neck = pose["bx"] + pose["lean"]
        shoulder_x = neck - reach if hand == "a" else neck + reach - 1.0
        shoulder_y = -pose["hip"] - pose["lift"] - 5.0
        pose[hand + "x"], pose[hand + "y"] = x - shoulder_x, y - shoulder_y

    # -- the workshop ---------------------------------------------------------------------------

    def _crown(self) -> int:
        """How much taller his hat makes him, for whatever lands on it."""
        return 0 if self.look.costume is None else self.look.costume.crown

    def _bench(self, **joints: float) -> Pose:
        """At work: a step back from it, a pencil behind his ear."""
        self.look.pencil = self.look.costume is None or self.look.costume.pencil
        self.look.gaze = (1, 1)
        self.pace = 40.0
        return self._pose(**{"turn": 0.7, "bx": -5.0, "lean": 1.0, "lx": -10.0, "rx": 0.0, **joints})

    def _act_hammer(self, pet, t: float) -> Pose:
        """Three good ones on the nail, then one on the thumb. It takes a moment to arrive."""
        look, last = self.look, HAMMER_HITS[-1]
        since = t - last
        sunk = 0.0
        up = 0.0
        for i, at in enumerate(HAMMER_HITS):
            sunk += 1.3 * between(t, at - 0.02, at + 0.02) if i < 3 else 0.0
            up = max(up, between(t, at - 0.42, at - 0.14) - between(t, at - 0.09, at))
        look.put("nail", 20.0, -6.0 + sunk)
        look.put("stump", 20.0, 0.0)
        for at in HAMMER_HITS[:3]:
            if 0.0 <= t - at < 0.15:
                look.sparkles.append((20, -12 + nearest(sunk), 2))
        if since < 0.35:
            pose = self._bench(hy=0.6 - 1.2 * up)
            look.over, look.mouth = "af", "lick" if up > 0.0 else "smile"
            if since >= 0.0:
                look.eyes, look.mouth, look.gaze = "wide", "smile", (0, 0)
            self._at(pose, "a", 16.0, -9.0)
            self._at(pose, "f", 13.0, -11.0 - 12.0 * up)
            look.hold("f", "hammer", 0.0, 0.0, 0 if up > 0.45 else 1)
            return pose
        throb = "thumb_big" if math.sin(t * 16.0) > 0.0 else "thumb"
        look.pencil, look.over, look.ears = True, "f", "back"
        self.pace = 36.0
        if since < 1.7:
            look.eyes, look.mouth = "wince", "yawn"
            hop = abs(math.sin((since - 0.35) * 9.0))
            pose = self._pose(bx=-5.0, lift=6.0 * hop, hip=4.0 + 1.5 * hop, lx=-9.0, rx=-1.0, ry=3.0 * hop, ta=30.0, tw=20.0)
            self._at(pose, "f", 9.0, -17.0 - 5.0 * hop)
        else:
            look.eyes, look.mouth = "sad", "o"
            pose = self._pose(bx=-5.0, hy=0.6, lx=-10.0, rx=0.0, ta=-30.0, tc=6.0)
            self._at(pose, "f", 6.0 + math.sin(t * 5.0), -12.0)
        look.hold("f", throb, 1.0, 1.0)
        return pose

    def _act_plane(self, pet, t: float) -> Pose:
        """Long strokes, and the shavings come off in curls. One of them has other plans."""
        look = self.look
        look.put("bench", 21.0, 0.0)
        for i in range(5):
            age = t - 0.75 - i * 0.65
            if age < 0.0:
                continue
            if i == 4:  # up, and down on his head
                rise = min(1.0, age / 0.8)
                look.put("curl", 22.0 - 25.0 * rise, -12.0 - (15.0 + self._crown()) * rise - 60.0 * rise * (1.0 - rise), 2)
            elif age < 0.7:
                look.toss("curl", 24.0 + age * (6.0 + 4.0 * i), -13.0 - 30.0 * age + 65.0 * age * age, int(age * 12.0))
            else:
                look.put("curl_flat", 28.0 + 2.8 * i, 0.0, 2)
        if t > 4.0:
            look.put("plane", 14.0, -9.0)
            pose = self._bench(turn=0.0)
            look.eyes, look.mouth, look.gaze = "open", "grin", (0, -1)
            return pose
        stroke = 0.5 - 0.5 * math.cos((t - 0.3) / 0.65 * 2.0 * math.pi) if t > 0.3 else 0.0
        look.mouth, look.over = "lick" if stroke > 0.5 else "smile", "af"
        pose = self._bench(lean=1.0 + 3.0 * stroke, hx=stroke, hip=4.0 - 0.8 * stroke)
        at = 13.0 + 10.0 * stroke
        look.put("plane", at, -9.0)
        self._at(pose, "a", at - 3.0, -12.0)
        self._at(pose, "f", at + 2.0, -12.0)
        return pose

    def _act_carve(self, pet, t: float) -> Pose:
        """Out of a block of wood, chip by chip: himself."""
        look = self.look
        look.put("stump", 21.0, 0.0)
        stage = 0 if t < 1.7 else 1 if t < 3.2 else 2
        look.put(("wood_0", "wood_1", "wood_2")[stage], 21.0, -6.0)
        if t >= 4.3:
            for start, x, y in ((4.3, 15, -21), (4.6, 28, -14), (4.9, 14, -10), (5.3, 27, -22)):
                if 0.0 <= t - start < 0.35:
                    look.sparkles.append((x, y, 2))
            pose = self._bench(turn=0.5 if t < 5.0 else 0.0, ax=-7.0, ay=-6.0, fx=6.0, fy=-6.0)
            look.mouth, look.eyes, look.gaze = "laugh" if t < 5.0 else "smirk", "happy" if t < 5.0 else "open", (0, 0)
            return pose
        beat = t * 3.0 if t > 0.4 else 0.0
        u, count = beat - math.floor(beat), int(beat)
        swing = between(u, 0.2, 0.7) - between(u, 0.85, 1.0)
        aim = -20.0 + 3.0 * (count % 4)
        look.over, look.mouth = "af", "lick"
        look.eyes = "half" if count % 5 == 4 else "open"
        pose = self._bench(hy=0.5 - swing)
        self._at(pose, "a", 9.0, aim + 6.0)
        self._at(pose, "f", 5.0, aim - 1.0 - 7.0 * swing)
        look.hold("a", "chisel", 5.0, -1.0)
        look.hold("f", "mallet", 0.0, 0.0, 0 if swing > 0.4 else 1)
        if count > 1:
            for i in range(5):
                x = 15.0 - (4.0 + 5.0 * i) * u + 9.0 * i * u * (i % 2)
                y = aim + 5.0 - (16.0 + 4.0 * i) * u + 38.0 * u * u
                look.bits.append((x, y, "nmoNn"[i]))
                look.bits.append((x + 1.0, y, "nmoNn"[i]))
        return pose

    def _act_build(self, pet, t: float) -> Pose:
        """A cloud of dust with tools coming out of it, and then there is a birdhouse."""
        look = self.look
        if t < 0.7:
            look.toss("hammer", 12.0, -16.0, int(t * 14.0), 1)
            look.mouth, look.over = "smirk", "f"
            pose = self._bench(bx=0.0, lx=-5.0, rx=5.0)
            self._at(pose, "f", 12.0, -15.0)
            return pose
        if t < 3.6:
            self.pace = 50.0
            shake = math.sin(t * 45.0)
            fade = between(t, 0.7, 0.95) - between(t, 3.3, 3.6)
            look.smoke = max(0.01, fade)
            things = ("hammer", "block", "handsaw", "chisel", "mallet", "block", "handsaw", "hammer")
            for i, name in enumerate(things):
                age = t - 0.9 - i * 0.3
                if 0.0 <= age < 0.8:
                    side = 1.0 if i % 2 == 0 else -1.0
                    look.toss(name, side * (8.0 + 30.0 * age), -22.0 - 50.0 * age + 95.0 * age * age, int(age * 14.0), 0)
            look.eyes, look.mouth = "wide", "teeth"
            return self._pose(bx=shake, hx=-2.0 * shake, ax=-9.0, ay=-8.0 * shake, fx=9.0, fy=8.0 * shake)
        look.put("birdhouse", 23.0, 0.0, 0)
        if t < 4.6:
            pose = self._bench(turn=0.0, ax=-8.0, ay=-6.0, fx=8.0, fy=1.0)
            look.mouth, look.gaze = "laugh", (0, 0)
            return pose
        out = between(t, 4.6, 4.8)
        bob = 1.0 if math.sin(t * 14.0) > 0.0 else 0.0
        look.put("bird", 23.0 - 5.0 * out, -14.0 - bob, 2)
        look.mouth, look.eyes = ("o", "wide") if t < 5.0 else ("laugh", "happy")
        pose = self._bench(turn=0.8, lean=0.0, tw=20.0)
        look.gaze = (1, -1)
        return pose

    def _act_measure(self, pet, t: float) -> Pose:
        """Measure twice, get slapped once."""
        look = self.look
        if t < 2.15:
            length = 26.0 * between(t, 0.3, 1.3) * (1.0 - between(t, 2.0, 2.15))
            for i in range(nearest(length)):
                look.bits.append((13.0 + i, -10.0, "y"))
                look.bits.append((13.0 + i, -9.0, "X" if i % 4 == 0 else "y"))
            look.bits.append((13.0 + length, -10.0, "E"))
            look.bits.append((13.0 + length, -8.0, "E"))
            look.bits.append((13.0 + length, -9.0, "E"))
            pose = self._bench(lean=2.0 * between(t, 0.3, 1.3), hy=1.0)
            look.eyes, look.mouth, look.over = "half", "lick", "f"
            self._at(pose, "f", 9.0, -8.0)
            look.put("tape", 11.0, -6.0)
            return pose
        since = t - 2.15
        look.pencil, look.band = True, "tape"
        look.ears, look.mouth = "back", "yawn" if since < 0.5 else "wobble"
        self.pace = 30.0
        wobble = math.exp(-since * 1.6) * math.sin(since * 20.0)
        hit = 1.0 - between(since, 0.1, 0.6)
        for i in range(9):  # the loose end
            look.bits.append((15.0 + i, -19.0 + 2.5 * math.sin(t * 9.0 - i * 0.6) * i / 8.0, "y"))
            look.bits.append((15.0 + i, -18.0 + 2.5 * math.sin(t * 9.0 - i * 0.6) * i / 8.0, "y"))
        pose = self._pose(bx=-2.0 * hit, hx=-3.0 * hit + 2.0 * wobble, lean=-2.0 * hit, hip=4.0 - hit, ax=-7.0, ay=0.0, fx=6.0, fy=0.0,
                          tw=20.0)
        if since > 1.2:  # feels about for whatever it is
            look.over = "af"
            pat = math.sin(t * 10.0)
            self._at(pose, "a", -9.0, -17.0 + 1.5 * pat)
            self._at(pose, "f", 9.0, -17.0 - 1.5 * pat)
        return pose

    def _act_drill(self, pet, t: float) -> Pose:
        """The bit jams, the drill does not, and something has to turn."""
        look = self.look
        look.put("wood_0", 27.0, 0.0)
        if t < 1.6:
            shake = 0.6 * math.sin(t * 60.0) if t > 0.5 else 0.0
            pose = self._bench(lean=1.0 + 2.0 * between(t, 0.5, 1.5), hx=shake)
            look.over, look.mouth = "af", "teeth" if t > 0.5 else "smile"
            look.put("drill", 17.0 + shake, -7.0)
            self._at(pose, "a", 11.0, -10.0)
            self._at(pose, "f", 13.0 + shake, -8.0)
            if t > 0.6:
                for i in range(5):
                    u = (t * 3.5 + i * 0.2) % 1.0
                    look.bits.append((21.0 - 9.0 * u, -11.0 - 7.0 * u * (i % 3) + 11.0 * u * u, "nmN"[i % 3]))
            return pose
        if t < 3.2:
            self.pace = 60.0
            angle = (t - 1.6) * 21.0
            look.put("drill", 17.0, -7.0 + (1.0 if math.sin(t * 50.0) > 0.0 else 0.0))
            look.view = "back" if math.cos(angle) < 0.0 else "front"
            look.bare = True
            look.eyes, look.mouth, look.ears = "wide", "yawn", "back"
            return self._pose(bx=-3.0, turn=math.sin(angle), lift=2.0, hip=5.0, ax=-9.0, ay=-3.0, fx=9.0, fy=-3.0, lx=-8.0, rx=2.0,
                              ta=8.0, tc=0.0, tw=2.0)
        look.put("drill", 17.0, 0.0)
        look.eyes, look.mouth, look.ears = "dizzy", "wobble", "back"
        sway = math.sin(t * 6.0)
        return self._pose(bx=-3.0 + 2.0 * sway, hx=2.0 * math.sin(t * 6.0 - 0.8), hip=3.0, lx=-9.0, rx=3.0, ta=-30.0, tc=2.0)

    # -- showing off ---------------------------------------------------------------------------

    def _act_ninja(self, pet, t: float) -> Pose:
        """A sign, a puff of smoke, a log."""
        look = self.look
        look.band = "ninja"
        for at in (0.8, 2.9):
            if at - 0.08 <= t < at + 0.45:
                look.smoke = between(t, at - 0.08, at + 0.05) - 0.95 * between(t, at + 0.1, at + 0.45)
        if t < 0.8:
            look.over, look.mouth, look.eyes = "af", "smirk", "half"
            pose = self._pose(hip=3.4, lx=-6.0, rx=6.0)
            self._at(pose, "a", -1.5, -8.0)
            self._at(pose, "f", 1.5, -10.0)
            return pose
        if t < 2.9:
            look.view = "log"
            peek = 1.6 < t < 1.9 or 2.0 < t < 2.7
            look.eyes, look.gaze = "open" if peek else "shut", (-1 if t < 2.0 else 1 if t < 2.35 else 0, 0)
            return self._pose(bx=math.sin(t * 40.0) if 1.35 < t < 1.55 else 0.0)
        look.mouth, look.eyes = "laugh", "happy" if t > 3.3 else "open"
        look.gaze = (0, 0)
        self.pace = 40.0
        return self._pose(hip=3.0, lx=-8.0, rx=7.0, ax=-8.0, ay=1.0, fx=8.0, fy=-9.0, tw=14.0)

    def _act_box(self, pet, t: float) -> Pose:
        """If it fits."""
        look = self.look
        if t < 0.6:
            look.gaze, look.mouth = (0, -1), "o"
            fall = t / 0.6
            look.put("carton", 0.0, -62.0 * (1.0 - fall * fall), 2)
            return self._pose(hip=4.0 - 2.0 * between(t, 0.4, 0.6))
        if t < 4.6:
            look.view = "box"
            self.pace = 30.0
            steps = between(t, 1.9, 2.1) - between(t, 3.5, 3.7)
            look.eyes = "shut" if t < 0.9 or 1.6 < t < 1.75 or 4.2 < t < 4.3 else "wide" if steps > 0.5 else "open"
            look.gaze = (0 if t < 1.2 else -1 if t < 1.6 else 1 if t < 2.7 else -1 if t < 3.6 else 0, 0)
            along = 9.0 * math.sin((t - 1.9) / 1.6 * 2.0 * math.pi) if 1.9 < t < 3.5 else 0.0
            return self._pose(bx=along, lift=steps * 2.4 * abs(math.sin(t * 13.0)), ta=10.0, tw=18.0)
        since = t - 4.6
        self.pace = 40.0
        look.mouth, look.eyes = "laugh", "happy" if since > 0.4 else "wide"
        if since < 0.9:
            look.toss("carton", 14.0 * since, -14.0 - 110.0 * since + 40.0 * since * since, int(since * 7.0))
        hop = math.sin(math.pi * min(1.0, since / 0.5))
        return self._pose(lift=7.0 * hop, hip=4.0 + 2.0 * hop, ax=-8.0, ay=-9.0, fx=8.0, fy=-9.0, ta=4.0, tc=24.0, tu=92.0, tw=16.0)

    def _act_dance(self, pet, t: float) -> Pose:
        look = self.look
        self.pace = 26.0
        down = between(t, 0.0, 0.4) - between(t, 4.6, 5.0)
        look.lights = t if 0.4 < t < 4.6 else -1.0
        ball = -36.0 - 24.0 * (1.0 - down)
        look.put("ball", 0.0, ball, 0)
        for y in range(-ROWS, nearest(ball) - 8):
            look.bits.append((0.0, float(y), "E"))
        beat = t * 4.0
        step, side = int(beat) % 16, 1.0 if int(beat) % 2 == 0 else -1.0
        bounce = abs(math.sin(beat * math.pi))
        look.mouth = "grin" if step % 4 < 2 else "laugh"
        look.eyes = "happy" if step >= 12 else "open"
        look.gaze = (int(side), 0)
        if step < 8:  # one arm at the ceiling, then the other
            up = step % 4 < 2
            pose = self._pose(hip=4.4 - 1.2 * bounce, bx=1.5 * side, hx=-1.0 * side, turn=0.35 * side, tw=22.0,
                              ax=-7.0 if up else -8.0, ay=2.0 if up else -13.0, fx=8.0 if up else 7.0, fy=-13.0 if up else 2.0)
            pose["ry" if up else "ly"] = 1.6 * bounce
            return pose
        if step < 12:  # round and round
            angle = beat * math.pi / 2.0
            look.view = "back" if math.cos(angle) < -0.01 else "front"
            look.bare = True
            return self._pose(turn=math.sin(angle), hip=5.0, ax=-8.0, ay=-3.0, fx=8.0, fy=-3.0, lx=-3.0, rx=3.0)
        return self._pose(hip=3.6 - 1.4 * bounce, bx=2.5 * side, lean=-1.5 * side, hx=1.5 * side, ax=5.0, ay=-1.0 + 3.0 * side,
                          fx=-5.0, fy=-1.0 - 3.0 * side, lx=-6.0, rx=6.0, tw=24.0)

    def _act_flip(self, pet, t: float) -> Pose:
        """Backwards, twice, tail and all."""
        look = self.look
        if t < 0.35:
            look.gaze, look.mouth = (0, -1), "smirk"
            return self._pose(hip=4.0 - 2.4 * between(t, 0.0, 0.25), hy=1.0, ax=-7.0, ay=3.0, fx=6.0, fy=3.0)
        if t < 1.25:
            u = (t - 0.35) / 0.9
            self.pace = 60.0
            look.quarter = int(u * 8.0)
            look.eyes, look.mouth = "happy", "laugh"
            return self._pose(lift=88.0 * u * (1.0 - u), hip=3.0, ax=2.0, ay=4.0, fx=-1.0, fy=4.0, lx=-4.0, ly=2.0, rx=4.0, ry=2.0,
                              ta=2.0, tc=24.0, tu=100.0, tw=2.0)
        since = t - 1.25
        self.pace = 40.0
        sink = 1.0 - between(since, 0.05, 0.3)
        look.mouth, look.eyes = "grin", "open"
        for x, y in ((-20, -24), (20, -26), (18, -8)):
            if 0.1 < since < 0.45:
                look.sparkles.append((x, y, 2))
        return self._pose(hip=4.0 - 2.4 * sink, hy=2.0 * sink, ax=-8.0, ay=-8.0, fx=8.0, fy=-8.0, lx=-6.0, rx=6.0, tw=14.0)

    def _act_juggle(self, pet, t: float) -> Pose:
        """A hammer, a saw and a block. What could go wrong."""
        look = self.look
        if t < 4.0:
            look.over, look.mouth = "af", "laugh" if t % 1.4 < 0.7 else "grin"
            self.pace = 45.0
            low = [0.0, 0.0]
            for i, name in enumerate(("hammer", "block", "handsaw")):
                phase = t * 1.5 + i * 2.0 / 3.0
                throw, u = int(phase), phase - math.floor(phase)
                side = -1.0 if throw % 2 == 0 else 1.0
                high = 4.0 * u * (1.0 - u)
                x = side * 13.0 * (1.0 - 2.0 * u)
                if t > 0.4:
                    look.toss(name, x, -14.0 - 28.0 * high, int(phase * 4.0))
                hand = 0 if side < 0.0 else 1
                low[hand] = max(low[hand], 1.0 - 3.0 * u)
            at = t * 1.5 % 1.0
            look.gaze = (-1 if at < 0.33 else 0 if at < 0.66 else 1, -1)
            pose = self._pose(hip=4.0 - 0.5 * low[0], hx=0.5 * math.sin(t * 9.4), tw=12.0)
            self._at(pose, "a", -13.0, -10.0 - 2.0 * low[0])
            self._at(pose, "f", 13.0, -10.0 - 2.0 * low[1])
            return pose
        since = t - 4.0
        hit = 1.0 - between(since, 0.05, 0.4)
        look.eyes, look.mouth, look.ears = "wince" if since < 0.35 else "dizzy", "wobble", "back"
        look.toss("block", 14.0 * since, -34.0 - self._crown() - 30.0 * since + 75.0 * since * since, int(since * 8.0))
        look.put("hammer", -20.0, 0.0, 0)
        look.put("handsaw", 24.0, 0.0, 0)
        return self._pose(hip=4.0 - 2.0 * hit, hy=2.0 * hit, hx=1.4 * math.sin(t * 7.0), ax=-4.0, ay=3.0, fx=4.0, fy=3.0, ta=-20.0, tc=6.0)

    def _act_coffee(self, pet, t: float) -> Pose:
        """One sip."""
        look = self.look
        look.bareheaded = t < 1.9
        if t < 1.9:
            sip = between(t, 0.5, 0.8) - between(t, 1.5, 1.8)
            look.over = "f"
            look.eyes, look.mouth = ("shut", "o") if sip > 0.6 else ("open", "smile")
            pose = self._pose(turn=0.3, hy=-0.8 * sip)
            self._at(pose, "f", 13.0 - 6.0 * sip, -8.0 - 4.0 * sip)
            look.hold("f", "cup", 1.0, 0.0)
            if sip < 0.3:
                look.put("steam", 14.0 + (1.0 if math.sin(t * 9.0) > 0.0 else 0.0), -14.0, 2)
            return pose
        if t < 2.3:  # it lands
            look.eyes, look.mouth, look.gaze = "wide", "smile", (0, 0)
            return self._pose(hip=5.0, hy=-1.0, ta=80.0, tc=0.0, tw=0.0, ax=-3.0, fx=3.0)
        if t < 4.7:
            self.pace, self.sway_speed = 60.0, 40.0
            look.eyes, look.mouth, look.twitch = "wide", "teeth", math.sin(t * 50.0) > 0.0
            look.gaze = (0, 0)
            run, shake = t * 5.0, 1.0 if int(t * 20.0) % 2 == 0 else -1.0
            front, back = foot_at(run, 6.0, 4.0), foot_at(run + 0.5, 6.0, 4.0)
            for i in range(4):  # so fast it leaves lines
                reach = 4 + (i * 3 + int(t * 20.0)) % 5
                for j in range(reach):
                    look.bits.append((-21.0 - j, -6.0 - 6.0 * i, "U"))
                    look.bits.append((19.0 + j, -4.0 - 6.0 * i, "U"))
            return self._pose(hip=4.0, hx=shake, bx=0.6 * shake, rx=front[0], ry=front[1], lx=back[0], ly=back[1],
                              ax=-6.0, ay=-4.0 * shake, fx=6.0, fy=4.0 * shake, ta=60.0, tc=4.0, tw=20.0)
        look.eyes, look.mouth = "happy", "grin"
        return self._pose(hip=3.4)

    def _act_skate(self, pet, t: float) -> Pose:
        """On a board he made himself. The core rolls him along; here he rides it."""
        look = self.look
        self.pace = 30.0
        rolling = between(t, 0.3, 0.6) - between(t, 4.9, 5.2)
        hop, spin = 0.0, -1
        for at in SKATE_HOPS:
            u = (t - at) / 0.75
            if 0.0 < u < 1.0:
                hop, spin = 4.0 * u * (1.0 - u), int(u * 4.0)
        if spin >= 0:
            look.toss("board", 0.0, -2.5 - 9.0 * hop, spin % 2 * 2, 0)
        else:
            look.put("board", 0.0, 0.0, 0)
        if rolling > 0.5 and hop == 0.0:
            for i in range(3):
                look.bits.append((-16.0 - (t * 40.0 + i * 5.0) % 12.0, -2.0 - i * 5.0, "U"))
        look.mouth, look.gaze = "laugh" if hop > 0.0 else "grin", (1, 0)
        look.eyes = "happy" if hop > 0.3 else "open"
        balance = math.sin(t * 7.0)
        return self._pose(turn=0.8 * rolling, lift=4.0 + 15.0 * hop, hip=3.4 - 0.8 * rolling + 1.4 * hop, lean=-1.0 + 2.0 * hop, lx=-7.0, rx=7.0,
                          ax=-8.0, ay=-2.0 + balance - 4.0 * hop, fx=8.0, fy=-2.0 - balance - 4.0 * hop, ta=12.0, tc=6.0, tw=14.0)

    def _act_hero(self, pet, t: float) -> Pose:
        """Is it a bird?"""
        look = self.look
        look.cape, look.wind = t, 0.35
        if t < 1.1:  # hands on hips, wind in the cape
            look.mouth, look.gaze = "smirk", (1, -1)
            return self._pose(turn=0.5, hip=4.8, ax=1.0, ay=4.0, ab=5.0, fx=-1.0, fy=4.0, fb=-5.0)
        if t < 4.0:
            up = between(t, 1.2, 1.7) - between(t, 3.6, 4.0)
            look.wind = 0.35 + 0.6 * up
            self.pace, look.over = 24.0, "f"
            look.mouth, look.gaze = "laugh", (1, -1)
            drift = math.sin(t * 3.0)
            for i in range(4):  # the wind of it
                fall = (t * 45.0 + i * 13.0) % 40.0
                if up > 0.8:
                    for j in range(4):
                        look.bits.append((-18.0 + 13.0 * i, -46.0 + fall + j, "u"))
            pose = self._pose(turn=0.7, lift=(15.0 + 2.0 * drift) * up, hip=5.0 + up, lean=1.5, lx=-7.0 * up - 2.0, ly=1.0, rx=1.0, ry=2.0 * up,
                              ax=-3.0, ay=4.0, ta=-20.0, tc=6.0, tw=16.0)
            pose.update(fx=5.0, fy=-20.0 * up)
            return pose
        since = t - 4.0
        self.pace = 40.0
        sink = 1.0 - between(since, 0.25, 0.6)
        look.mouth, look.eyes = "grin", "open"
        return self._pose(turn=0.4, hip=4.0 - 2.2 * sink, hy=1.5 * sink, lx=-8.0, rx=7.0, ax=-7.0, ay=0.0, fx=2.0 if sink > 0.5 else 1.0, fy=5.0)


