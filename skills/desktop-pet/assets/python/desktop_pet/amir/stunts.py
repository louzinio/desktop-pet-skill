"""More of his acts: the second helping of nonsense, and the one thing each costume is for."""

from __future__ import annotations

import math

from .acts import Shows
from .stage import ROWS, Pose, between, foot_at, nearest


class Stunts(Shows):
    """Acts, written like the ones in acts.py."""

    def _confetti(self, t: float, x: float, y: float) -> None:
        for i in range(14):
            across = 26.0 * math.sin(i * 2.4)
            up = 30.0 + 9.0 * math.sin(i * 5.1)
            side = 15.0 if across > 0.0 else -15.0  # from both sides of him, never over his face
            self.look.bits.append((x + side + across * t, min(-1.0, y - up * t + 42.0 * t * t), "ryagp"[i % 5]))

    def _act_chop(self, pet, t: float) -> Pose:
        """Timber."""
        look = self.look
        hits = (0.9, 1.6, 2.3)
        if t < 2.9:
            up, shake = 0.0, 0.0
            for at in hits:
                up = max(up, between(t, at - 0.5, at - 0.15) - between(t, at - 0.1, at))
                if 0.0 <= t - at < 0.3:
                    shake = math.sin((t - at) * 60.0)
                    for i in range(5):
                        u = (t - at) / 0.3
                        look.bits.append((17.0 - (3.0 + 3.0 * i) * u, -7.0 - 8.0 * u * (i % 3) + 8.0 * u * u, "nmN"[i % 3]))
            look.put("tree", 21.0 + shake, 0.0, 0)
            look.over, look.mouth = "f", "teeth" if up > 0.5 else "grin"
            pose = self._bench(lean=2.5 - 4.0 * up, hy=0.5 - up)
            self._at(pose, "f", 10.0 - 8.0 * up, -8.0 - 12.0 * up)
            look.hold("f", "axe", 0.0, 0.0, 0 if up > 0.4 else 1)
            return pose
        fall = between(t, 2.9, 3.7)
        if fall < 0.5:
            look.put("tree", 21.0 + 4.0 * fall, 0.0, 0)
        else:
            look.toss("tree", 27.0, -8.0, 1, 0)
        look.put("tree_stump", 20.0, 0.0)
        look.mouth, look.eyes, look.gaze = "yawn" if t < 3.7 else "laugh", "open" if t < 3.9 else "happy", (1, 0)
        jolt = 1.0 - between(t, 3.7, 4.1) if t > 3.6 else 0.0
        look.over = "af" if t < 3.7 else ""
        pose = self._bench(lift=3.0 * jolt, ax=-7.0, ay=-7.0, fx=7.0, fy=-7.0)
        if t < 3.7:  # hands round his mouth, shouting
            self._at(pose, "a", -11.0, -13.0)
            self._at(pose, "f", 7.0, -13.0)
        return pose

    def _act_guitar(self, pet, t: float) -> Pose:
        """Solo. He made the guitar, of course."""
        look = self.look
        self.pace = 40.0
        wild = t > 2.4
        strum, nod = math.sin(t * (26.0 if wild else 13.0)), abs(math.sin(t * (9.0 if wild else 6.5)))
        look.eyes = "shut" if wild else "happy" if t % 2.0 > 1.2 else "open"
        look.mouth = "yawn" if wild and t % 1.0 < 0.6 else "teeth" if wild else "grin"
        look.over = "af"
        look.put("guitar", 3.0, -3.0 + (0.0 if nod < 0.5 else 1.0))
        for i in range(3):
            u = (t * 0.9 + i / 3.0) % 1.0
            if t > 0.4:
                look.put("note", 20.0 + 6.0 * math.sin(i * 2.0 + t), -16.0 - 20.0 * u, 2)
        pose = self._pose(hip=4.5 - 1.5 * nod, hy=2.0 * nod, hx=math.sin(t * 4.0), lean=-1.0 if wild else 0.0, lx=-7.0, rx=7.0,
                          ry=2.0 * nod if wild else 0.0, tw=24.0)
        self._at(pose, "a", -3.0, -6.0 + 1.6 * strum)
        self._at(pose, "f", 13.0 + 1.5 * math.sin(t * 5.0), -11.0)
        return pose

    def _act_surf(self, pet, t: float) -> Pose:
        """The sea comes to him."""
        look = self.look
        sea = between(t, 0.0, 0.9) - between(t, 4.6, 5.4)
        self.pace, self.sway_speed = 24.0, 5.0
        for x in range(-40, 40):
            top = 9.0 * sea + 2.0 * sea * math.sin(x * 0.22 + t * 6.0) + 5.0 * sea * math.exp(-((x + 30.0) / 9.0) ** 2)
            for y in range(1, nearest(top) + 1):
                foam = y >= nearest(top) - (1 if math.sin(x * 0.9 + t * 8.0) > 0.2 else 0)
                look.bits.append((float(x), float(-y), "u" if foam else "A" if math.sin(x * 0.4 + t * 5.0 + y) > 0.6 else "a"))
        for i in range(6):
            u = (t * 1.6 + i / 6.0) % 1.0
            if sea > 0.8:
                look.bits.append((-18.0 - 12.0 * u, -10.0 - 14.0 * u * (1.0 + 0.3 * (i % 3)) + 18.0 * u * u, "u"))
        rock = math.sin(t * 6.0)
        look.put("surfboard", 0.0, -10.5 * sea - rock, 1)
        look.mouth, look.eyes = "laugh", "happy" if t % 2.0 > 1.4 else "open"
        look.gaze = (1, 0)
        return self._pose(turn=0.8, lift=12.0 * sea + rock, hip=2.8, lean=1.5 * rock, hx=-rock, lx=-7.0, rx=7.0, ax=-8.0, ay=-4.0 + 2.0 * rock,
                          fx=8.0, fy=-4.0 - 2.0 * rock, ta=20.0, tc=8.0, tw=20.0)

    def _act_yarn(self, pet, t: float) -> Pose:
        """Pat, pat, pat - and then it has him."""
        look = self.look
        if t < 3.0:
            hop = (t * 1.5) % 1.0
            away = 6.0 * math.sin(math.pi * hop)
            look.toss("yarn", 19.0 + away, -4.5, int(t * 9.0), 1)
            for i in range(nearest(12.0 + away)):
                look.bits.append((7.0 + i, -1.0 - (1.0 if math.sin(i * 0.9) > 0.3 else 0.0), "p"))
            look.eyes, look.mouth, look.gaze = "wide", "laugh" if hop < 0.4 else "smile", (1, 1)
            self.pace, look.ears = 40.0, "twitch" if hop < 0.2 else "up"
            low = between(hop, 0.75, 0.98) - between(hop, 0.0, 0.2) + (1.0 if hop < 0.2 else 0.0)
            return self._pose(turn=0.9, hip=2.4, bx=-3.0, lean=2.0, hy=1.0, lx=-9.0, rx=1.0, ax=5.0, ay=4.0, fx=8.0 + 2.0 * low, fy=-4.0 + 8.0 * low,
                              ta=30.0, tc=10.0, tw=24.0)
        look.wrap = "p"
        struggle = math.sin(t * 24.0) if t % 0.9 < 0.5 else 0.0
        look.eyes, look.mouth = ("wince", "teeth") if t % 0.9 < 0.5 else ("open", "wobble")
        look.gaze, look.ears = (0, 0), "back"
        look.toss("yarn", 22.0, -4.5, 0, 1)
        self.pace = 50.0
        return self._pose(bx=struggle, hx=-struggle, hip=3.0, ax=3.0, ay=3.0, fx=-3.0, fy=3.0, lx=-3.0, rx=3.0, tw=10.0)

    def _act_umbrella(self, pet, t: float) -> Pose:
        """A cloud of his very own."""
        look = self.look
        come = between(t, 0.0, 0.6) - between(t, 4.4, 5.0)
        x = -40.0 + 40.0 * between(t, 0.0, 0.6) + 45.0 * between(t, 4.4, 5.0)
        look.put("cloud", x, -48.0, 0)
        open_up = 1.5 < t < 3.4
        if come > 0.9:
            for i in range(14):
                u = (t * 2.2 + i * 0.37) % 1.0
                column, floor = -13.0 + (i * 11) % 27, -40.0 if open_up else -28.0
                y = -47.0 + 46.0 * u
                if y < floor or abs(column) > 16.0:
                    look.bits.append((column, y, "a"))
                    look.bits.append((column, y + 1.0, "a"))
        if t < 1.5:
            wet = t > 0.7
            look.eyes, look.mouth, look.ears = ("sad", "wobble", "droop") if wet else ("open", "o", "up")
            look.gaze = (0, 0 if wet else -1)
            return self._pose(hy=1.0 if wet else 0.0, ta=-40.0 if wet else 0.0, tc=2.0, tw=3.0)
        look.over = "f"
        if open_up:
            look.mouth, look.eyes = "smirk", "open"
            pose = self._pose(tw=10.0)
            self._at(pose, "f", 13.0, -14.0)
            look.hold("f", "umbrella", 0.0, 0.0)
            return pose
        # A gust, and it is inside out.
        look.mouth, look.eyes, look.ears = "teeth", "half", "back"
        pose = self._pose(hx=math.sin(t * 30.0) if t < 3.9 else 0.0, ta=-20.0)
        self._at(pose, "f", 13.0, -14.0)
        look.hold("f", "umbrella_out", 0.0, 0.0)
        return pose

    def _act_laser(self, pet, t: float) -> Pose:
        """There is a red dot. There is nothing else."""
        look = self.look
        self.pace = 45.0
        if t < 3.4:
            x, y = 24.0 * math.sin(t * 3.1), -1.0 - 14.0 * max(0.0, math.sin(t * 2.3 + 1.0))
            side = 1.0 if x > 0.0 else -1.0
            swipe = 1.0 if math.sin(t * 15.0) > 0.0 else 0.0
            look.eyes, look.mouth, look.gaze = "wide", "laugh" if swipe > 0.0 else "smile", (int(side), 1 if y > -6.0 else 0)
            pose = self._pose(turn=0.8 * side, bx=x * 0.25, hip=2.6 + 2.0 * swipe, lean=1.5 * side, hx=side, lift=2.0 * swipe,
                              lx=-6.0 + x * 0.25, rx=6.0 + x * 0.25, ta=30.0, tw=26.0)
            hand = "f" if side > 0.0 else "a"
            look.over = hand
            self._at(pose, hand, x * 0.8, min(-4.0, y - 6.0 + 6.0 * swipe))
        else:  # it stopped. On his nose.
            x, y = 0.0, -17.0
            look.eyes, look.mouth, look.gaze = "wide", "smile", (0, 1)
            if t > 4.1:
                look.eyes, look.mouth, look.ears = "wince", "wobble", "back"
            pose = self._pose(hip=3.4, tw=2.0)
            if t > 4.0:
                look.over = "f"
                self._at(pose, "f", 1.0, -15.0)
        for dx in (0, 1):
            for dy in (0, 1):
                look.bits.append((x + dx, min(-1.0, y + dy), "r"))
        return pose

    def _act_lift(self, pet, t: float) -> Pose:
        """Personal best."""
        look = self.look
        look.over = "af"
        if t < 3.6:
            up = 0.45 * between(t, 0.6, 1.1) + 0.55 * between(t, 1.9, 2.5)
            shake = math.sin(t * 55.0) * (0.7 if up > 0.2 else 0.0)
            look.eyes, look.mouth, look.ears = ("wince", "teeth", "back") if t < 2.6 else ("happy", "laugh", "up")
            look.red = 1.1 < t < 2.5
            high = -4.0 - 32.0 * up
            pose = self._pose(hip=2.0 + 2.4 * up, hx=0.4 * shake, bx=0.4 * shake, lx=-8.0, rx=8.0, ta=-20.0, tw=4.0)
            self._at(pose, "a", -14.0, high)
            self._at(pose, "f", 14.0, high + shake)
            look.put("barbell", 0.0, high + 4.0, 1)
            return pose
        since = t - 3.6
        look.put("barbell", 0.0, min(0.0, -32.0 + 130.0 * since * since), 1)
        jump = max(0.0, math.sin((since - 0.45) * 7.0)) if 0.45 < since < 0.9 else 0.0
        look.eyes, look.mouth = ("wide", "o") if since < 0.9 else ("open", "grin")
        self.pace = 40.0
        return self._pose(lift=8.0 * jump, hip=4.0, ax=-7.0, ay=-4.0, fx=7.0, fy=-4.0, lx=-7.0, rx=7.0)

    def _act_gum(self, pet, t: float) -> Pose:
        """Blows a bubble. Then the bubble has a go."""
        look = self.look
        look.bareheaded = True
        if t < 0.8:
            look.mouth = "wobble" if int(t * 10.0) % 2 == 0 else "smile"
            return self._pose(hy=0.5 * math.sin(t * 20.0))
        if t < 3.3:
            size = 2.0 + 9.0 * between(t, 0.8, 2.4)
            look.balloon = (0.0, -13.0 + size * 0.45, size, "B")
            look.eyes, look.mouth = "wide" if t > 1.8 else "half", "o"
            up = between(t, 1.9, 3.0)
            kick = math.sin(t * 12.0)
            return self._pose(lift=15.0 * up, hip=5.0, ax=-7.0, ay=1.0 + 2.0 * kick * up, fx=7.0, fy=1.0 - 2.0 * kick * up, ly=max(0.0, 2.0 * kick) * up,
                              ry=max(0.0, -2.0 * kick) * up, ta=-20.0, tw=16.0)
        since = t - 3.3
        self.pace = 30.0
        look.splat = True
        look.eyes, look.mouth, look.ears = "wide" if since < 0.4 else "half", "smile", "back"
        down = 1.0 - between(since, 0.0, 0.3)
        return self._pose(lift=14.0 * down, hip=4.0 - 1.5 * (1.0 - between(since, 0.3, 0.6)), ax=-5.0, ay=2.0, fx=5.0, fy=2.0)

    def _act_ghost(self, pet, t: float) -> Pose:
        """Very frightening. Mind the ears."""
        look = self.look
        if t < 0.7:
            look.put("sheet", 0.0, -62.0 * (1.0 - between(t, 0.0, 0.7)), 2)
            look.gaze, look.mouth = (0, -1), "smirk"
            return self._pose()
        if t < 3.9:
            look.view = "ghost"
            boo = 1.8 < t < 2.6
            look.eyes = "wide" if boo else "open"
            look.gaze = (0 if boo else 1 if math.sin(t * 2.4) > 0.0 else -1, 0)
            return self._pose(lift=3.0 + 2.0 * math.sin(t * 3.0) + (7.0 if boo else 0.0), bx=6.0 * math.sin(t * 1.9), ta=0.0, tw=22.0)
        look.toss("sheet", 30.0 * (t - 3.9), -20.0 - 60.0 * (t - 3.9) + 90.0 * (t - 3.9) ** 2, int((t - 3.9) * 6.0))
        look.mouth, look.eyes = "laugh", "happy"
        return self._pose(ax=-8.0, ay=-7.0, fx=8.0, fy=-7.0, tw=16.0)

    def _act_pogo(self, pet, t: float) -> Pose:
        look = self.look
        self.pace = 50.0
        going = between(t, 0.2, 0.6) - between(t, 3.9, 4.2)
        u = (t * 1.9) % 1.0
        high = 4.0 * u * (1.0 - u) * going * (8.0 + 8.0 * between(t, 1.0, 3.0))
        press = 2.0 * going * (1.0 - min(1.0, high / 4.0))
        look.put("pogo", 0.0, -high, 1)
        look.over = "af"
        look.mouth, look.eyes = "laugh" if high > 4.0 else "teeth", "happy" if high > 9.0 else "open"
        pose = self._pose(lift=5.0 + high - press, hip=3.4, lx=-3.0, rx=3.0, hy=0.5 * press, ta=-30.0 + 5.0 * high, tc=8.0, tw=8.0)
        self._at(pose, "a", -6.0, -11.0 - high + press)
        self._at(pose, "f", 6.0, -11.0 - high + press)
        return pose

    # -- one for each costume -------------------------------------------------------------------

    def _act_moon(self, pet, t: float) -> Pose:
        """One small step, very slowly."""
        look = self.look
        for i in range(12):
            if math.sin(t * 3.0 + i * 1.9) > -0.2:
                look.bits.append(((i * 29) % 78 - 39.0, -58.0 + (i * 17) % 34, "y" if i % 4 == 0 else "u"))
        self.pace = 14.0
        if t < 3.8:
            u = (t / 1.9) % 1.0
            high = 4.0 * u * (1.0 - u)
            look.mouth, look.gaze = "o" if high > 0.6 else "grin", (1, -1)
            drift = math.sin(t * 2.0)
            return self._pose(turn=0.5, lift=17.0 * high, hip=5.0, ax=-7.0, ay=-3.0 + 2.0 * drift, fx=7.0, fy=-3.0 - 2.0 * drift, lx=-6.0, ly=3.0 * high,
                              rx=5.0, ry=1.0 * high, ta=0.0, tc=8.0, tw=20.0)
        look.put("flag", 24.0, -14.0 * (1.0 - between(t, 3.8, 4.1)), 0)
        look.mouth, look.over = "grin", "f"
        pose = self._pose(turn=0.3, hip=4.6)
        self._at(pose, "f", 9.0, -23.0)  # a salute
        return pose

    def _act_balloon(self, pet, t: float) -> Pose:
        look = self.look
        look.bareheaded = True
        if t < 1.7:
            size = 1.5 + 6.5 * between(t, 0.3, 1.6)
            puff = math.sin(t * 9.0)
            look.balloon = (12.0 + size * 0.7, -15.0, size, "r")
            look.over, look.mouth, look.eyes = "f", "o", "wince" if puff > 0.0 else "half"
            pose = self._pose(turn=0.5, hx=0.5 * puff, hy=0.4 * puff)
            self._at(pose, "f", 11.0, -14.0)
            return pose
        if t < 3.9:
            up = between(t, 1.7, 2.6)
            sway, lift = math.sin(t * 3.0), 13.0 * up
            look.balloon = (12.0 + 2.0 * sway, -36.0 - lift * 0.9, 8.0, "r")
            for i in range(9):
                look.bits.append((12.0 + 2.0 * sway * (1.0 - i / 9.0), -28.0 - lift + i, "E"))
            look.over, look.mouth, look.eyes = "f", "laugh", "happy" if t > 2.8 else "wide"
            kick = math.sin(t * 10.0)
            pose = self._pose(lift=lift, hip=6.0, bx=sway, lx=-3.0 + kick, rx=3.0 + kick, ly=max(0.0, kick), ry=max(0.0, -kick), ax=-7.0, ay=0.0, ta=-20.0, tc=12.0)
            self._at(pose, "f", 12.0, -20.0 - lift)
            return pose
        since = t - 3.9
        if since < 0.3:
            for i in range(10):
                angle = i * 0.63
                look.bits.append((12.0 + (8.0 + 30.0 * since) * math.cos(angle), -48.0 + (8.0 + 30.0 * since) * math.sin(angle), "r"))
        fall = max(0.0, 13.0 - 160.0 * since * since)
        flat = 1.0 - between(since, 0.5, 0.9) if fall <= 0.0 else 0.0
        look.eyes, look.mouth, look.ears = ("wide", "yawn", "up") if fall > 0.0 else ("dizzy", "wobble", "back") if since < 1.2 else ("open", "grin", "up")
        self.pace = 60.0
        return self._pose(lift=fall, hip=4.0 - 2.4 * flat, hy=2.0 * flat, ax=-8.0, ay=-6.0 if fall > 0.0 else 2.0, fx=8.0, fy=-6.0 if fall > 0.0 else 2.0, lx=-7.0, rx=7.0)

    def _act_pancake(self, pet, t: float) -> Pose:
        """Two perfect flips. Then the third."""
        look, crown = self.look, self._crown()
        look.bareheaded = True
        u, count = (t / 1.1) % 1.0, int(t / 1.1)
        look.over = "f"
        self.pace = 45.0
        if t < 3.3:
            toss = between(u, 0.0, 0.12) - between(u, 0.15, 0.4)
            pose = self._pose(turn=0.4, hy=-0.5 * toss, bx=-2.0)
            self._at(pose, "f", 10.0, -9.0 - 4.0 * toss)
            look.hold("f", "pan", 7.0, 0.0)
            air = max(0.0, (u - 0.1) / 0.9)
            high = 4.0 * air * (1.0 - air) * (24.0 + crown if count == 2 else 20.0)
            along = 17.0 - (15.0 * between(air, 0.3, 0.9) if count == 2 else 0.0)
            drop = (15.0 + crown) * between(air, 0.6, 1.0) if count == 2 else 0.0
            if high > 3.0:
                look.toss("pancake", along, -11.0 - high - drop, int(air * 6.0) % 2 * 2)
            else:
                look.put("pancake", along, -9.0 - drop, 2)
            look.gaze, look.mouth = (1 if count < 2 else 0, -1), "laugh" if high > 8.0 else "grin"
            return pose
        look.put("pancake_hat", 0.0, -23.0 - crown, 2)
        look.eyes, look.mouth = ("wide", "smile") if t < 3.9 else ("happy", "lick")
        look.gaze = (0, 0 if t < 3.9 else -1)
        pose = self._pose()
        self._at(pose, "f", 10.0, -8.0)
        look.hold("f", "pan", 7.0, 0.0)
        return pose

    def _act_zap(self, pet, t: float) -> Pose:
        """Have you tried turning it off first?"""
        look = self.look
        look.put("fusebox", 24.0, -5.0)
        if t < 1.6:
            twist = math.sin(t * 9.0)
            look.over, look.mouth, look.eyes = "f", "lick", "half"
            pose = self._bench(turn=0.7)
            look.gaze = (1, 0)
            self._at(pose, "f", 14.0, -13.0 + 1.5 * twist)
            look.hold("f", "wrench", 0.0, 0.0, 1)
            return pose
        if t < 3.0:
            flick = int(t * 16.0) % 2 == 0
            look.tint = "y" if flick else ""
            look.eyes, look.mouth, look.ears = "wide", "teeth", "up"
            look.gaze = (0, 0)
            self.pace = 80.0
            for i in range(4):
                angle = i * 1.57 + (0.8 if flick else 0.0)
                for j in range(5):
                    reach = 17.0 + j * 1.6
                    look.bits.append((-3.0 + reach * math.cos(angle) + j % 2 * 2.0, min(-1.0, -17.0 + reach * math.sin(angle)), "y"))
            jerk = 1.0 if flick else -1.0
            return self._pose(bx=-5.0 + jerk, hip=5.5, hx=-jerk, ax=-9.0, ay=-6.0 * jerk, fx=9.0, fy=-5.0, lx=-12.0, rx=2.0, ta=50.0 * jerk, tc=0.0, tw=0.0)
        since = t - 3.0
        for i in range(6):  # still smoking
            u = (since * 0.9 + i / 6.0) % 1.0
            look.bits.append((-9.0 + 3.0 * i + 2.0 * math.sin(u * 6.0 + i), -31.0 - 14.0 * u, "U"))
            look.bits.append((-8.0 + 3.0 * i + 2.0 * math.sin(u * 6.0 + i), -31.0 - 14.0 * u, "U"))
        look.eyes, look.mouth, look.ears = "wide" if since < 0.8 else "half", "wobble" if since < 0.8 else "grin", "back"
        look.gaze = (0, 0)
        return self._pose(bx=-4.0, hip=3.4, lx=-10.0, rx=2.0, ax=-5.0, ay=2.0, fx=5.0, fy=2.0, ta=70.0, tc=-9.0, tw=4.0)

    def _act_potion(self, pet, t: float) -> Pose:
        """For science."""
        look = self.look
        look.bareheaded = True
        look.over = "f"
        if t < 2.2:
            drink = between(t, 1.1, 1.5)
            for i in range(4):
                u = (t * 1.3 + i / 4.0) % 1.0
                if drink < 0.3:
                    look.bits.append((13.0 + 1.5 * math.sin(i * 2.0 + t * 5.0), -17.0 - 12.0 * u, "g"))
            look.eyes, look.mouth = ("shut", "o") if drink > 0.5 else ("half", "smirk")
            look.gaze = (1, 0)
            pose = self._pose(turn=0.4, hy=-drink)
            self._at(pose, "f", 12.0 - 5.0 * drink, -9.0 - 3.0 * drink)
            look.hold("f", "flask", 1.0, 0.0)
            return pose
        if t < 4.4:
            self.pace, self.sway_speed = 60.0, 20.0
            look.over = ""
            look.tint = "gpaO"[int((t - 2.2) * 5.0) % 4]
            grow = between(t, 2.2, 3.0)
            wobble = math.sin(t * 16.0)
            look.eyes, look.mouth = "dizzy" if t % 0.8 < 0.4 else "wide", "wobble" if t % 0.6 < 0.3 else "yawn"
            return self._pose(hip=4.0 + 3.0 * grow * abs(wobble), hy=-2.0 * wobble * grow, hx=2.0 * math.sin(t * 11.0), ax=-9.0, ay=-7.0 * wobble, fx=9.0,
                              fy=7.0 * wobble, tw=40.0)
        look.smoke = between(t, 4.35, 4.45) - 0.95 * between(t, 4.6, 5.0)
        look.over = ""
        look.mouth, look.eyes = "laugh", "happy"
        return self._pose(ax=-8.0, ay=-7.0, fx=8.0, fy=-7.0)

    def _act_treasure(self, pet, t: float) -> Pose:
        look = self.look
        if t < 2.8:
            u = (t * 1.5) % 1.0
            dig = between(u, 0.0, 0.35) - between(u, 0.45, 0.8)
            look.over, look.mouth = "af", "teeth" if dig > 0.5 else "lick"
            pose = self._bench(lean=3.0 - 3.0 * dig, hip=3.4)
            self._at(pose, "a", 10.0 - 2.0 * dig, -12.0 - 3.0 * dig)
            self._at(pose, "f", 13.0 - 3.0 * dig, -7.0 - 4.0 * dig)
            look.put("shovel", 15.0 - 3.0 * dig, 0.0 - 5.0 * dig, 1)
            for i in range(6):
                if u > 0.4:
                    v = (u - 0.4) / 0.6
                    look.bits.append((14.0 - (5.0 + 5.0 * i) * v, min(-1.0, -8.0 - (24.0 + 3.0 * i) * v + 34.0 * v * v), "Nm"[i % 2]))
            heap = min(5, int(t * 2.0))
            for i in range(heap):
                for j in range(11 - 2 * i):
                    look.bits.append((26.0 + i + j, -1.0 - i, "N" if (i + j) % 3 == 0 else "m"))
            return pose
        rise = between(t, 2.8, 3.2)
        lid = t > 3.5
        look.put("chest_open" if lid else "chest", 23.0, 11.0 * (1.0 - rise) if rise < 1.0 else 0.0, 1)
        if lid:
            for i in range(5):
                if math.sin(t * 7.0 + i * 1.7) > 0.3:
                    look.sparkles.append((14 + (i * 7) % 20, -14 - (i * 5) % 12, 1 + i % 2))
            look.eyes, look.mouth = "happy" if t > 4.2 else "wide", "laugh"
        else:
            look.mouth = "o"
        return self._bench(ax=-7.0, ay=-6.0 if lid else 2.0, fx=7.0, fy=-6.0 if lid else 2.0, lift=2.0 * abs(math.sin(t * 9.0)) if t > 4.2 else 0.0)

    def _act_spell(self, pet, t: float) -> Pose:
        """Woodwork, the easy way."""
        look = self.look
        look.over = "f"
        wave = math.sin(t * 8.0)
        magic = between(t, 0.9, 1.4) - between(t, 4.2, 4.6)
        look.eyes, look.mouth = ("shut", "smirk") if t < 0.9 else ("open", "laugh" if t > 2.4 else "o")
        lift = 6.0 * magic + math.sin(t * 3.0) * magic
        pose = self._pose(turn=0.2, lift=lift, hip=4.6 + magic, tw=16.0)
        self._at(pose, "f", 13.0 + 2.0 * wave, -20.0 - lift + wave)
        look.hold("f", "wand", 0.0, 0.0)
        for i, name in enumerate(("hammer", "block", "handsaw", "mallet")):
            angle = t * 3.2 + i * math.pi / 2.0
            if magic > 0.15:
                look.toss(name, 27.0 * magic * math.cos(angle), -20.0 - 9.0 * magic * math.sin(angle), int(t * 6.0 + i), 0 if math.sin(angle) > 0.0 else 2)
        for i in range(9):
            u = (t * 1.1 + i * 0.31) % 1.0
            if magic > 0.2:
                look.bits.append((20.0 * math.sin(i * 2.2 + t), min(-1.0, -4.0 - 38.0 * u), "ypa"[i % 3]))
        return pose

    def _act_lasso(self, pet, t: float) -> Pose:
        look = self.look
        self.pace = 40.0
        if t < 2.6:
            size = 6.0 + 9.0 * between(t, 0.2, 1.4)
            for i in range(44):
                angle = i / 44.0 * 2.0 * math.pi
                look.bits.append((4.0 + size * math.cos(angle), -40.0 + size * 0.28 * math.sin(angle + t * 3.0) + math.sin(angle + t * 13.0), "n"))
            for i in range(12):
                look.bits.append((9.0 + (4.0 + size * math.cos(t * 13.0) - 9.0) * i / 11.0, -28.0 - i, "m"))
            look.over, look.mouth, look.gaze = "f", "grin" if t < 1.4 else "laugh", (0, -1)
            pose = self._pose(hx=0.8 * math.sin(t * 13.0), hip=4.4, tw=20.0)
            self._at(pose, "f", 9.0 + math.cos(t * 13.0), -27.0)
            return pose
        # Caught something: himself.
        look.wrap = "n"
        look.eyes, look.mouth, look.ears = ("wide", "o", "up") if t < 3.2 else ("half", "wobble", "back")
        look.gaze = (0, 1 if t < 3.6 else 0)
        hop = abs(math.sin(t * 8.0)) if t > 3.6 else 0.0
        return self._pose(lift=3.0 * hop, hip=4.0, hx=math.sin(t * 8.0), ax=3.0, ay=3.0, fx=-3.0, fy=3.0, lx=-2.5, rx=2.5, tw=16.0)

    def _act_gift(self, pet, t: float) -> Pose:
        look = self.look
        if t < 2.4:
            shake = math.sin(t * 34.0) if t % 0.8 > 0.35 else 0.0
            look.over, look.mouth, look.ears = "af", "o" if shake != 0.0 else "smile", "twitch" if shake != 0.0 else "up"
            look.gaze = (0, 1)
            pose = self._pose(hx=1.0 if t % 1.6 > 0.8 else -1.0)
            look.put("gift", shake, -2.0, 1)
            self._at(pose, "a", -8.0 + shake, -7.0)
            self._at(pose, "f", 8.0 + shake, -7.0)
            return pose
        since = t - 2.4
        if since < 1.4:
            self._confetti(since, 0.0, -12.0)
        look.put("gift_open", 0.0, 0.0, 1)
        up = between(since, 0.05, 0.3)
        look.put("bird", 10.0 * math.sin(since * 4.0) * up, -12.0 - 26.0 * up - 2.0 * math.sin(since * 9.0), 2)
        look.eyes, look.mouth = ("wide", "yawn") if since < 0.7 else ("happy", "laugh")
        look.gaze = (0, -1)
        return self._pose(ax=-9.0, ay=-7.0, fx=9.0, fy=-7.0, lift=3.0 * abs(math.sin(since * 7.0)) if since > 0.7 else 0.0, tw=20.0)

    def _act_duel(self, pet, t: float) -> Pose:
        """Him, against a post that never did anything to anyone."""
        look = self.look
        hits = (1.0, 1.6, 2.2, 3.2)
        up = 0.0
        for at in hits:
            up = max(up, between(t, at - 0.35, at - 0.12) - between(t, at - 0.08, at))
            if 0.0 <= t - at < 0.18:
                look.sparkles.append((22, -14, 2))
        if t < 3.2:
            jolt = 1.0 if any(0.0 <= t - at < 0.1 for at in hits) else 0.0
            look.put("wood_0", 26.0 + jolt, -6.0)
        else:
            slide = 8.0 * between(t, 3.4, 4.0)
            look.put("post_low", 26.0, -6.0)
            look.put("post_high", 26.0 + slide, -13.0 + 13.0 * between(t, 3.6, 4.0))
        look.put("stump", 26.0, 0.0)
        look.over, look.mouth = "f", "teeth" if t < 3.2 else "grin"
        if t > 3.9:
            look.eyes, look.mouth = "happy", "laugh"
            pose = self._bench()
            self._at(pose, "f", 7.0, -22.0)
            look.hold("f", "sword", 0.0, 0.0)
            return pose
        look.eyes = "angry" if t < 3.2 else "half"
        pose = self._bench(lean=3.0 - 3.0 * up, bx=-5.0, rx=3.0)
        look.gaze = (1, 0)
        self._at(pose, "f", 11.0 - 6.0 * up, -10.0 - 10.0 * up)
        look.hold("f", "sword", 0.0, 0.0, 0 if up > 0.4 else 1)
        return pose

    def _act_search(self, pet, t: float) -> Pose:
        """The clue was himself all along."""
        look = self.look
        side = 1.0 if t < 1.6 else -1.0 if t < 3.0 else 0.0
        look.over, look.mouth = "f", "smile" if t < 3.0 else "o"
        look.gaze = (int(side), 1 if t < 3.0 else 0)
        creep = math.sin(t * 7.0)
        if t < 3.0:
            for i in range(4):
                look.bits.append((-24.0 + 14.0 * i, -1.0, "N"))
                look.bits.append((-22.0 + 14.0 * i, -1.0, "N"))
            pose = self._pose(turn=0.8 * side, hip=2.6, lean=2.0 * side, hx=side, hy=1.5, lx=-6.0 + creep, rx=6.0 + creep, ly=max(0.0, creep), ry=max(0.0, -creep), tw=12.0)
            self._at(pose, "f", 15.0 * side + 2.0 * creep, -8.0)
        else:
            look.lens = True
            pose = self._pose(hx=0.5 * creep)
            self._at(pose, "f", 9.0, -8.0)
        look.hold("f", "magnifier", 0.0, 0.0)
        return pose
