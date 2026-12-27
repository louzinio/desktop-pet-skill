"""How Amir Latex is drawn: a small pixel puppet, with no GUI dependency.

The head, torso and hands are drawn by hand, as rows of palette letters; the limbs and the tail
from their joints, on the pixel grid. `compose` turns a pose (joints, in cells) and a `Look` into
rows to draw. See references/drawing.md for how to change him or draw someone else this way.

Everything is drawn facing right, then mirrored: x grows forwards from the middle of the body,
y grows downwards and the ground is 0, so the lowest row of cells is y = -1.
"""

from __future__ import annotations

import math

from .costumes import COSTUME_COLOURS, PIECES, Costume
from .props import PROP_COLOURS, PROPS, turned

COLUMNS, ROWS = 80, 60
FRAME_S = 1 / 20
"""He is redrawn this often: crisp steps on the grid, not a shimmer of half moves."""

PALETTE = {
    "K": "#16161C", "D": "#08080C", "H": "#343949", "G": "#7F8CA8", "L": "#DCE6F7",
    "S": "#EDBE9E", "s": "#C98B6C", "W": "#FFFFFF", "w": "#C8D0DE", "M": "#6E2630", "T": "#E4775F",
    "Z": "#D5DAE3", "z": "#8E97A8", "C": "#AEB7C7", "b": "#F2789A", "B": "#FF9CC2", "h": "#D8265E",
    "x": "#FFD84D", **PROP_COLOURS, **COSTUME_COLOURS,
}
"""K latex, D its deepest shade, H G L its sheen, S s skin, W w teeth and eyes, M mouth, T tongue,
Z z zip and buckle, C claws, b blush, B h the boxers and their hearts, x a sparkle."""
SPARKLE = "x"
ANGRY = {"S": "T", "s": "M"}
RIM = {"u": "E", "W": "K"}
"""White would melt into a white window, so where it meets the outside it gets an edge."""


def nearest(value: float) -> int:
    """To the nearest cell. The hair on top settles a joint that eases onto a half cell from
    below, so every language rounds it the same way."""
    return math.floor(value + 0.5 + 1e-6)


# -- the parts -------------------------------------------------------------------------------

EARS = {
    "up": ("K.....", "KK....", "KHK...", "KHHK..", "KKHHKK"),
    "back": ("......", "......", "KK....", "KHKK..", "KKHHKK"),
    "droop": ("......", "......", "......", "KKK...", "KHHKKK"),
    "twitch": ("......", "K.....", "KKK...", "KHHK..", "KKHHKK"),
}
SKULL = (
    "..KKKKKKKKKKKKKKKKKKKKKKKK..",
    "..KKKKKKKKKKKKKKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKKKKKKKKKKKKKK..",
    "....KKKKKKKKKKKKKKKKKKKK....",
)
"""The cowl, from the brow down; the ears stand on its first row."""
FACE = (
    ".ssssssssssssssss.",
    "sSSSSSSSSSSSSSSSSs",
    "SSSSSSSSSSSSSSSSSS",
    "SSSSSSSSSSSSSSSSSS",
    ".SSSSSSSSSSSSSSSS.",
    "..sSSSSSSSSSSSSs..",
)
"""What the cowl leaves bare: cheeks, mouth and chin."""
MOUTHS = {
    "grin": ("M..............M", "MWWWWWWWWWWWWWWM", ".MWwWWwWWwWWwWM.", "..MWWWWWWWWWWM.."),
    "laugh": ("MMMMMMMMMMMMMMMM", "MWWWWWWWWWWWWWWM", ".MMMMTTTTTTMMMM.", "...MMTTTTTTMM..."),
    "smile": ("................", "..M..........M..", "...MMMMMMMMMM...", "................"),
    "teeth": (".MMMMMMMMMMMMMM.", ".MWWwWWwWWwWWwM.", ".MWWwWWwWWwWWwM.", ".MMMMMMMMMMMMMM."),
    "sad": ("................", "....MMMMMMMM....", "...M........M...", "..M..........M.."),
    "yawn": (".....MMMMMM.....", "....MMMMMMMM....", "....MMTTTTMM....", ".....MTTTTM....."),
    "o": ("................", "......MMMM......", "......MMMM......", ".......MM......."),
    "wobble": ("................", "...MM..MM..MM...", "..M..MM..MM..M..", "................"),
    "lick": ("................", "..M..........M..", "...MMMMTTTMMM...", ".......TTT......"),
    "nap": ("................", "....s......s....", ".....ssssss.....", "................"),
    "smirk": ("..............M.", "............MM..", "...MMMMMMMMM....", "................"),
}
EYES = {
    # The back eye, then the front one: white, no pupils - he looks by moving them.
    "open": (("WWWWW.", "WWWWWW", ".WWWW."), (".WWWWW", "WWWWWW", ".WWWW.")),
    "wide": ((".WWWW.", "WWWWWW", "WWWWWW", ".WWWW."), (".WWWW.", "WWWWWW", "WWWWWW", ".WWWW.")),
    "half": (("......", "WWWWWW", ".WWWW."), ("......", "WWWWWW", ".WWWW.")),
    "angry": (("WW....", "WWWW..", ".WWWWW"), ("....WW", "..WWWW", "WWWWW.")),
    "sad": (("...WW.", ".WWWWW", "WWWWW."), (".WW...", "WWWWW.", ".WWWWW")),
    "shut": (("......", "G....G", ".GGGG."), ("......", "G....G", ".GGGG.")),
    "happy": ((".WWWW.", "WW..WW", "W....W"), (".WWWW.", "WW..WW", "W....W")),
    "dizzy": (("W...W.", ".W.W..", "..W...", ".W.W..", "W...W."), (".W...W", "..W.W.", "...W..", "..W.W.", ".W...W")),
    "wince": (("WW....", "..WWW.", "WW...."), ("....WW", ".WWW..", "....WW")),
}
SHADES = (
    "zzzzzzzzzzzzzzzzzzzzzzzz",
    "zDLLDDDDDDz..zDLLDDDDDDz",
    "zDLDDDDDDDz..zDLDDDDDDDz",
    ".zDDDDDDDz....zDDDDDDDz.",
    "..zzzzzzz......zzzzzzz..",
)
TORSO = (
    "..KKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKK..",
    "..KKKKKKKKKKKK..",
)
ZIP = ("ZZ", "zZ", "ZZ", "Zz", "ZZ", "zZ")
BOXERS = (
    ".BBBBBBBBBB.",
    "BBhBhBBhBhBB",
    "BBhhhBBhhhBB",
    ".BBhBBBBhBB.",
)
"""Through the tear in the seat of the suit: pink, with hearts."""
CLOTH = ("WWwWW.", "WwWWWw", ".WWwW.")
BALL = (
    ".........KKKK...........",
    "......KKKKKKKKKKK.......",
    "....KKKKKKKKKKKKKKK.....",
    "...KKKKKKKKKKKKKKKKKK...",
    "..KKKKKKKKKKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKK..",
)

HEAD_ROWS = 18
TAIL_BONES = 12
TAIL_STEP = 2.2


# -- drawing ----------------------------------------------------------------------------------


class Canvas:
    """The grid, always drawn facing right. ``flip`` says it will be mirrored, so the sheen can
    be put on the side that ends up on the left: the light never moves."""

    def __init__(self, flip: bool = False) -> None:
        self.cells = [["."] * COLUMNS for _ in range(ROWS)]
        self.flip = flip

    def get(self, x: int, y: int) -> str:
        column, row = x + COLUMNS // 2, y + ROWS
        return self.cells[row][column] if 0 <= row < ROWS and 0 <= column < COLUMNS else "."

    def put(self, x: int, y: int, letter: str) -> None:
        column, row = x + COLUMNS // 2, y + ROWS
        if 0 <= row < ROWS and 0 <= column < COLUMNS:
            self.cells[row][column] = letter

    def sprite(self, x: int, y: int, rows: tuple[str, ...], flip: bool = False) -> None:
        for r, row in enumerate(rows):
            for c, letter in enumerate(row[::-1] if flip else row):
                if letter != ".":
                    self.put(x + c, y + r, letter)

    def sheen(self, left: int, width: int, y: int, inset: int, rows: tuple[str, ...]) -> None:
        """Light on something ``width`` cells wide from ``left``, ``inset`` from its lit side."""
        if self.flip:
            self.sprite(left + width - inset - len(rows[0]), y, rows, flip=True)
        else:
            self.sprite(left + inset, y, rows)

    def limb(self, points: list[tuple[float, float]], width: int, rim: bool = False, letter: str = "K") -> None:
        """A tube of latex through ``points``. With ``rim`` its far half is edged where it
        crosses the body, so black on black still reads."""
        dots = _along(points)
        if rim:
            for x, y in dots[len(dots) // 2:]:
                for r in range(-1, width + 1):
                    for c in range(-1, width + 1):
                        if self.get(x + c, y + r) == "K":
                            self.put(x + c, y + r, "H")
        for x, y in dots:
            for r in range(width):
                for c in range(width):
                    self.put(x + c, y + r, letter)


def _along(points: list[tuple[float, float]]) -> list[tuple[int, int]]:
    """The grid cells a line through ``points`` visits, each once in a row."""
    out: list[tuple[int, int]] = []
    for (ax, ay), (bx, by) in zip(points, points[1:]):
        steps = max(1, nearest(max(abs(bx - ax), abs(by - ay))))
        for i in range(steps + 1):
            cell = (nearest(ax + (bx - ax) * i / steps), nearest(ay + (by - ay) * i / steps))
            if not out or out[-1] != cell:
                out.append(cell)
    return out


# -- poses ------------------------------------------------------------------------------------

STAND: dict[str, float] = {
    "hip": 4.0, "bx": 0.0, "lean": 0.0, "hx": 0.0, "hy": 0.0, "turn": 0.0,
    "ax": -1.0, "ay": 4.0, "ab": 0.5, "fx": 1.0, "fy": 4.0, "fb": -0.5,
    "lx": -5.0, "ly": 0.0, "rx": 5.0, "ry": 0.0,
    "ta": -6.0, "tc": 14.0, "tt": 0.0, "tu": 180.0, "tw": 6.0, "lift": 0.0,
}
"""A pose, in cells and degrees. ``hip`` how high the hips are, ``bx`` where the body is, ``lean``
the shoulders past the hips, ``hx hy`` the head off its rest, ``turn`` 0 to the viewer .. 1 to where
he goes. ``ax ay ab`` the back hand from its shoulder and the elbow's bend, ``fx fy fb`` the front
one; ``lx ly`` the back foot from the middle and off the ground, ``rx ry`` the front one. ``ta`` the
tail's angle at its root (0 back, 90 up), ``tc`` its curl per bone, ``tt`` what the tip adds to
that, ``tu`` as far up as it curls, ``tw`` its sway. ``lift`` raises everything."""


class Look:
    """What a frame shows besides the joints: the parts that switch rather than ease."""

    def __init__(self) -> None:
        self.eyes = "open"
        self.mouth = "grin"
        self.ears = "up"
        self.twitch = False
        self.gaze = (0, 0)
        self.view = "front"
        self.over = ""
        self.blush = False
        self.red = False
        self.shades = -1.0
        self.gleam = -1.0
        self.cloth = False
        self.pencil = False
        self.band = ""
        self.quarter = 0
        self.spin = 0.0
        self.settle = False
        self.sore = False
        self.costume: Costume | None = None
        self.hat = 0
        self.bareheaded = False
        self.wind = 0.0
        self.tint = ""
        self.wrap = ""
        self.splat = False
        self.lens = False
        self.balloon: tuple[float, float, float, str] | None = None
        self.lights = -1.0
        self.bare = False
        self.cape = -1.0
        self.smoke = 0.0
        self.props: list[tuple[str, float, float, int, int]] = []
        self.holds: list[tuple[str, str, float, float, int]] = []
        self.bits: list[tuple[float, float, str]] = []
        self.sparkles: list[tuple[int, int, int]] = []

    def put(self, name: str, x: float, y: float, layer: int = 1) -> None:
        """A prop with the middle of its foot at (x, y): 0 behind him, 1 before him but under
        his raised hands, 2 over everything."""
        self.props.append((name, x, y, layer, -1))

    def toss(self, name: str, x: float, y: float, quarter: int, layer: int = 2) -> None:
        """A prop in the air, its middle at (x, y), turned by quarters."""
        self.props.append((name, x, y, layer, quarter % 4))

    def hold(self, hand: str, name: str, x: float = 0.0, y: float = 0.0, quarter: int = 0) -> None:
        """A tool in a hand ("a" back, "f" front), off by (x, y) from its grip: upright, or
        pointing forward after a quarter turn."""
        self.holds.append((hand, name, x, y, quarter))


def compose(pose: dict[str, float], look: Look, tail: list[float], breath: int = 0, flip: bool = False) -> list[str]:
    """Rows of palette letters for a pose; ``flip`` faces it left."""
    c = Canvas(flip)
    if look.cape >= 0.0 and look.view in ("front", "back"):
        _draw_cape(c, pose, look.cape, look.wind)
    _draw_props(c, look, 0)
    if look.view == "ball":
        _draw_ball(c, pose, look, breath)
    elif look.view == "log":
        _draw_log(c, pose, look)
    elif look.view == "ghost":
        _draw_ghost(c, pose, look, tail)
    elif look.view == "box":
        _draw_box(c, pose, look, tail)
    else:
        _draw_body(c, pose, look, tail)
    if look.quarter % 4 != 0:
        _tumble(c, look.quarter % 4, 15 + nearest(pose["lift"]))
    if look.spin > 0.0:
        _spin(c, look.spin, 16 + nearest(pose["lift"]))
    if look.settle:
        _settle(c)
    _draw_props(c, look, 2)
    for x, y, letter in look.bits:
        c.put(nearest(x), nearest(y), letter)
    _draw_rim(c)
    if look.balloon is not None:
        _draw_balloon(c, look.balloon, pose["lift"] if look.balloon[3] == "B" else 0.0)
    if look.lights >= 0.0:
        _draw_lights(c, look.lights)
    if look.smoke > 0.0:
        _draw_smoke(c, look.smoke, pose["bx"])
    for x, y, size in look.sparkles:
        _sparkle(c, x, y, size)
    rows = c.cells
    if look.tint != "":
        rows = [[look.tint if letter in "KHGLD" else letter for letter in row] for row in rows]
    if look.red:
        rows = [[ANGRY.get(letter, letter) for letter in row] for row in rows]
    return ["".join(row[::-1] if flip else row) for row in rows]


def _draw_body(c: Canvas, p: dict[str, float], look: Look, tail: list[float]) -> None:
    turn, side, costume = p["turn"], abs(p["turn"]), look.costume
    sleeves, legs = (costume.sleeves, costume.legs) if costume is not None else ("", "")
    hip_x, hip_y = p["bx"], -p["hip"] - p["lift"]
    neck_x, neck_y = hip_x + p["lean"], hip_y - 7.0
    away = look.view == "back"
    spread = 4.5 - 2.5 * side
    reach = 7.0 - 1.5 * side
    back_arm, front_arm = (neck_x - reach, neck_y + 2.0), (neck_x + reach - 1.0, neck_y + 2.0)

    if not away:
        if costume is not None and costume.pack:
            c.sprite(nearest(neck_x - 11.0 - 2.0 * side), nearest(hip_y) - 9, PIECES["pack"])
        _draw_tail(c, (hip_x - 5.0, hip_y - 2.0), tail)
    if "a" not in look.over:
        _draw_arm(c, back_arm, (p["ax"], p["ay"]), p["ab"], away, sleeves)
    _draw_leg(c, (hip_x - spread, hip_y - 1.0), (hip_x + p["lx"], -p["ly"] - p["lift"]), turn, -1, legs)
    _draw_leg(c, (hip_x + spread - 1.0, hip_y - 1.0), (hip_x + p["rx"] - 1.0, -p["ry"] - p["lift"]), turn, 1, legs)
    _draw_torso(c, hip_x, nearest(hip_y), neck_x, turn, look)
    if look.wrap != "":  # tied up
        for r in range(4):
            for i in range(18):
                c.put(nearest(hip_x) - 9 + i, nearest(hip_y) - 1 - 2 * r + (1 if (i + r) % 6 < 3 else 0), look.wrap)
    if away:
        if costume is not None and costume.pack:
            c.sprite(nearest(neck_x) - 4, nearest(hip_y) - 8, PIECES["pack"])
        _draw_tail(c, (hip_x - 1.0, hip_y - 6.0), tail)
    if "f" not in look.over:
        _draw_arm(c, front_arm, (p["fx"], p["fy"]), p["fb"], True, sleeves)
    head_x, chin = nearest(neck_x + p["hx"]), nearest(neck_y + p["hy"])
    for y in range(chin - 1, nearest(hip_y) - len(TORSO) + 1):  # a neck, when he stretches it
        x = nearest(neck_x + (head_x - neck_x) * 0.5)
        c.sprite(x - 4, y, ("KKKKKKKK",))
    _draw_head(c, head_x, chin, turn, look)
    _draw_props(c, look, 1)
    for hand, name, x, y, quarter in look.holds:
        arm, reached = (back_arm, "a") if hand == "a" else (front_arm, "f")
        _draw_tool(c, name, arm[0] + p[reached + "x"] + x, arm[1] + p[reached + "y"] + y, quarter)
    if "a" in look.over:
        _draw_arm(c, back_arm, (p["ax"], p["ay"]), p["ab"], True, sleeves)
    if "f" in look.over:
        _draw_arm(c, front_arm, (p["fx"], p["fy"]), p["fb"], True, sleeves)
    if look.cloth:
        c.sprite(nearest(front_arm[0] + p["fx"]) - 3, nearest(front_arm[1] + p["fy"]) - 1, CLOTH)


def _draw_tail(c: Canvas, root: tuple[float, float], bones: list[float]) -> None:
    x, y = root
    points = [root]
    for bone in bones:
        x -= math.cos(bone) * TAIL_STEP
        y = min(y - math.sin(bone) * TAIL_STEP, -2.0)
        points.append((x, y))
    c.limb(points, 2)
    lit = _along(points)
    for i in range(len(lit) // 3, len(lit) - 2):
        if i % 6 < 2:
            c.put(lit[i][0] + (1 if c.flip else 0), lit[i][1], "G")


def _draw_arm(c: Canvas, shoulder: tuple[float, float], hand: tuple[float, float], bend: float, rim: bool,
              cloth: str) -> None:
    sx, sy = shoulder
    hx, hy = sx + hand[0], sy + hand[1]
    length = max(0.001, math.sqrt(hand[0] * hand[0] + hand[1] * hand[1]))
    ex, ey = (sx + hx) / 2 + hand[1] / length * bend, (sy + hy) / 2 - hand[0] / length * bend
    c.limb([(sx, sy - 1.0), (ex, ey - 1.0), (hx - 0.5, hy - 1.0)], 2, rim)
    if cloth != "":  # a sleeve, down to the glove
        c.limb([(sx, sy - 1.0), (ex, ey - 1.0), (ex + (hx - ex) * 0.5, ey + (hy - ey) * 0.5 - 1.0)], 2, letter=cloth)
    gx, gy = nearest(hx), nearest(hy)
    c.sprite(gx - 1, gy - 1, ("KKK", "KKK"))
    across, down = hx - ex, hy - ey
    if abs(across) > abs(down) * 1.2:
        tip = gx + 2 if across > 0 else gx - 2
        c.put(tip, gy - 1, "C")
        c.put(tip, gy + 1, "C")
        c.put(tip - (1 if across > 0 else -1), gy + 1, "K")
        c.put(tip, gy, "K")
    else:
        tip = gy + 1 if down > 0 else gy - 2
        for i, letter in enumerate("CKC"):
            c.put(gx - 1 + i, tip, letter)


def _draw_leg(c: Canvas, hip: tuple[float, float], foot: tuple[float, float], turn: float, which: int,
              cloth: str) -> None:
    fx, fy = foot
    c.limb([(hip[0] - 1.0, hip[1]), (fx - 1.0, fy - 3.0)], 3, letter=cloth if cloth != "" else "K")
    x, y = nearest(fx), nearest(fy)
    toe = 1 if turn > 0.3 or (which > 0 and turn > -0.3) else -1
    for i in range(-1, 3):
        c.put(x + i * toe, y - 2, "K")
    for i, letter in enumerate("KKCKC"):
        c.put(x + (i - 1) * toe, y - 1, letter)
    if (which < 0) != c.flip and cloth == "":
        c.put(x, y - 3, "G")
        c.put(x, y - 2, "G")


def _draw_torso(c: Canvas, hip_x: float, hip_y: int, neck_x: float, turn: float, look: Look) -> None:
    top = hip_y - len(TORSO)
    narrow = 1 if abs(turn) > 0.53 else 0
    front = nearest(turn * 4.0)
    for r, row in enumerate(TORSO):
        x = nearest(neck_x + (hip_x - neck_x) * r / (len(TORSO) - 1)) - 8
        c.sprite(x + narrow, top + r, (row[narrow:len(row) - narrow],))
        if look.costume is not None:
            _draw_cloth(c, look.costume, x, top + r, r, narrow, front // 2, look.view == "back")
        elif look.view == "back":
            c.put(x + 8, top + r, "H")
        elif r < len(ZIP):
            c.sprite(x + 7 + front, top + r, (ZIP[r],))
    if look.costume is None or look.costume.cloth == "K":
        c.sheen(nearest(neck_x) - 8, 16, top + 2, 3 + narrow, ("LG", "GH", "H."))
    if look.view == "back":
        if not look.bare:
            c.sprite(nearest(hip_x) - 6, hip_y - 4, BOXERS)


def _draw_cloth(c: Canvas, costume: Costume, x: int, y: int, r: int, narrow: int, slide: int, away: bool) -> None:
    """One row of what he wears: it moves round his body as he turns, and stays inside it."""
    row, shape = costume.torso[r], TORSO[r]
    for i in range(narrow, len(shape) - narrow):
        if shape[i] == "." and row[i] == ".":
            continue
        letter = row[max(1, min(14, i - slide))]
        if away:
            letter = costume.cloth
        if letter != ".":
            c.put(x + i, y, letter)


def _draw_hat(c: Canvas, left: int, top: int, slide: int, look: Look, hats_only: bool = False) -> None:
    """What he wears on his head. ``look.hat`` is how far a hat has flown up off it."""
    costume = look.costume
    if costume is None:
        return
    for name, x, y, slides in costume.head:
        if (slides and look.view == "back") or (hats_only and y >= 0):
            continue
        rows = PIECES[name]
        # Drawings name their top row, or for a hat with y < 0 how far its foot is above the brow.
        c.sprite(left + x + (slide if slides else 0), top + y if y >= 0 else top + 7 + y - len(rows) - look.hat, rows,
                 flip=name == "puff_left" and x > 0)
    if costume.ears_through:
        ears = EARS[look.ears]
        c.sprite(left + 1, top - 2, ears)
        c.sprite(left + 21, top - 2, ears, flip=True)
    if costume.bubble and not hats_only:
        _draw_collar(c, left + 14, top + 8)
    if costume.bubble and not hats_only and not look.bareheaded:
        _draw_bubble(c, left + 14, top + 8)


def _draw_bubble(c: Canvas, x: int, y: int) -> None:
    """A glass helmet: only its rim and a glint, so his face stays the point."""
    for dy in range(-15, 13):
        half = 18.5 * math.sqrt(max(0.0, 1.0 - (abs(dy + 1) / 14.0) ** 3))
        inner = 17.5 * math.sqrt(max(0.0, 1.0 - (abs(dy + 1) / 13.0) ** 3)) if abs(dy + 1) < 13 else 0.0
        for dx in range(-19, 19):
            across = abs(dx + 0.5)
            if inner <= across < half:
                c.put(x + dx, y + dy, "U" if dx * dy > 40 else "w")
    c.sheen(x - 14, 28, y - 9, 1, ("..LL", ".L..", "L...", "L..."))


def _draw_collar(c: Canvas, x: int, y: int) -> None:
    for i in range(20):
        c.put(x - 10 + i, y + 11, "U")
        c.put(x - 10 + i, y + 10, "E")


def _draw_head(c: Canvas, x: int, bottom: int, turn: float, look: Look) -> None:
    left, top = x - 14, bottom - HEAD_ROWS
    slide = nearest(turn * 3.0)
    ears = EARS[look.ears]
    c.sprite(left + 2, top, ears)
    c.sprite(left + 20, top, EARS["twitch"] if look.twitch and look.ears == "up" else ears, flip=True)
    c.sprite(left, top + 4, SKULL)
    c.sprite(left + 2, top + 4, ears[4:])
    c.sprite(left + 20, top + 4, ears[4:], flip=True)
    if look.view != "back":
        c.sprite(left + 5 + slide, top + 11, FACE)
        c.sprite(left + 6 + slide, top + 12, MOUTHS[look.mouth])
        if look.blush:
            c.sprite(left + 5 + slide, top + 12, ("bbb", "bbb"))
            c.sprite(left + 20 + slide, top + 12, ("bbb", "bbb"))
    c.sheen(left, 28, top + 6, 5, ("LLL..", "LGG..", "G...."))
    c.sheen(left, 28, top + 5, 20, ("GG", ".G"))
    if look.costume is not None and look.costume.mask:
        c.sprite(left + 2, top + 7, PIECES["mask"])
    if look.view == "back":
        for r in range(6, 17):
            c.put(x, top + r, "H")
        _draw_hat(c, left, top, slide, look)
        return
    if look.gleam >= 0.0:
        for r in range(4, 11):
            at = left - 4 + nearest(look.gleam * 40.0) - r
            for i in range(3):
                if c.get(at + i, top + r) in "KHG":
                    c.put(at + i, top + r, "L")
    back, front = EYES[look.eyes]
    gx, gy = look.gaze
    rise = 1 if len(back) > 3 else 0
    c.sprite(left + 4 + slide + gx, top + 8 - rise + gy, back)
    c.sprite(left + 18 + slide + gx, top + 8 - rise + gy, front)
    if look.sore:  # a lump and a plaster, or what his hat leaves in sight of them, and one on his cheek
        c.sprite(left + 11, top + 1, ("..TT..", ".TTTT.", "TTTTTT"))
        c.sprite(left + 16, top + 5, ("WWwrrwWW", "WWwrrwWW"))
        c.sprite(left + 5 + slide, top + 15, ("WrW", ".WrW"))
    _draw_hat(c, left, top, slide, look)
    if look.band != "":
        _draw_band(c, left, top, look.band)
    if look.pencil:
        c.sprite(left + 22, top + 5, PROPS["pencil"])
    if look.splat:
        c.sprite(left + 5 + slide, top + 10, ("..BB.....BBBB.....", ".BBBBBBBBBBBBBBB..", "BBBBBBBBBBBBBBBBBB", "BBbBBBBBBBBBBbBBBB", ".BBBB.BBBBBB.BBBB.", "..BB...BB.....BB.."))
    if look.lens:  # an eye, much magnified
        c.sprite(left + 18, top + 6, (".WWWWWWW.", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", "WWWWWWWWW", ".WWWWWWW."))
    if look.shades >= 0.0:
        c.sprite(left + 2 + slide, top + 7 - nearest((1.0 - look.shades) * 14.0), SHADES)


def _draw_ball(c: Canvas, p: dict[str, float], look: Look, breath: int) -> None:
    """Curled up: the body a ball behind the head, the tail round it to the nose."""
    rows = BALL if breath else BALL[1:]
    if look.costume is not None and look.costume.cloth != "K":
        rows = (*(row.replace("K", look.costume.cloth) for row in rows[:-2]), *rows[-2:])
    c.sprite(-25, -len(rows), rows)
    if look.costume is None:
        c.sheen(-25, 24, 2 - len(rows), 7, ("LLLG..", "..GG..", ".....G"))
    tail = [(-26.0, -6.0), (-25.0, -3.0), (-21.0, -2.0), (-9.0, -2.0)]
    for x, y in _along(tail)[2:]:
        c.put(x, y - 1, "D")
    c.limb(tail, 2)
    for x in (-19, -18, -17):
        c.put(x, -2, "G")
    head, chin = nearest(8 + p["hx"]), nearest(p["hy"]) - 1
    for y in range(chin - 1, -2):  # propped up on its front legs
        c.sprite(head - 11, y, ("KKKKKKKKKKKKKKKKKKKK",) if y < -4 else ("KKKKK..........KKKKK",))
    _draw_head(c, head, chin, 0.0, look)
    c.sprite(head - 10, -2, ("KKKKKK......KKKKKK", "KCKCKK......KKCKCK"))


def _draw_props(c: Canvas, look: Look, layer: int) -> None:
    for name, x, y, where, quarter in look.props:
        if where != layer:
            continue
        rows = PROPS[name] if quarter < 0 else turned(PROPS[name], quarter)
        top = nearest(y) - len(rows) if quarter < 0 else nearest(y - len(rows) / 2)
        c.sprite(nearest(x - len(rows[0]) / 2), top, rows)


def _draw_tool(c: Canvas, name: str, x: float, y: float, quarter: int) -> None:
    rows = turned(PROPS[name], quarter)
    if quarter % 2 == 0:
        c.sprite(nearest(x) - len(rows[0]) // 2, nearest(y) + 2 - len(rows), rows)
    else:
        c.sprite(nearest(x) - 2, nearest(y) - len(rows) // 2, rows)


def _draw_band(c: Canvas, left: int, top: int, kind: str) -> None:
    """Round his head: a ninja's red band, or the tape measure that got him."""
    if kind == "tape":
        for r in range(4):
            for i in range(28):
                c.put(left + i, top + 8 + r, "X" if r < 2 and i % 4 == 1 else "y")
        return
    for i in range(26):
        c.put(left + 1 + i, top + 6, "r")
        c.put(left + 1 + i, top + 7, "R")
    c.limb([(left - 1.0, top + 6.0), (left - 6.0, top + 8.0)], 2, letter="r")
    c.limb([(left - 1.0, top + 7.0), (left - 4.0, top + 12.0)], 2, letter="R")


def _draw_cape(c: Canvas, p: dict[str, float], t: float, wind: float) -> None:
    """Off his shoulders: it hangs down his back, and the ``wind`` (0 to 1) takes it out behind."""
    x, y = p["bx"] + p["lean"], -p["hip"] - p["lift"] - 6.0
    angle = math.radians(90.0 - 72.0 * wind)
    for i in range(34):
        u = i / 33.0
        bend = angle + math.sin(t * (3.0 + 7.0 * wind) - u * 4.0) * (0.1 + 0.35 * wind) * u
        x -= math.cos(bend) * 0.62 * (0.75 + 0.35 * wind)
        y += math.sin(bend) * 0.62 * (0.55 + 0.45 * wind)
        half = 7.0 + 4.5 * u - 3.0 * wind * (1.0 - u)
        for j in range(nearest(half * 2.0) + 1):
            side = j - half
            fold = math.sin(side * 0.9 + t * 2.0) > 0.55 or abs(side) > half - 1.0
            c.put(nearest(x + side * math.sin(bend)), min(-1, nearest(y + side * math.cos(bend))), "R" if fold else "r")


def _draw_log(c: Canvas, p: dict[str, float], look: Look) -> None:
    """The ninja's trick: a log where he stood. Somebody is in it, though."""
    x = nearest(p["bx"])
    c.sprite(x - 7, -22, PROPS["log"])
    c.sprite(x + 7, -17, PROPS["leaf"])
    c.sprite(x - 5, -15, ("NXXXXXXXXN", "XXXXXXXXXX", "XXXXXXXXXX", "NXXXXXXXXN"))
    _draw_hat(c, x - 14, -28, 0, look, True)
    if look.eyes == "open":
        gaze = look.gaze[0]
        c.sprite(x - 4 + gaze, -14, ("WWW", "WWW"))
        c.sprite(x + 1 + gaze, -14, ("WWW", "WWW"))


def _draw_ghost(c: Canvas, p: dict[str, float], look: Look, tail: list[float]) -> None:
    x, y = nearest(p["bx"]), -nearest(p["lift"])
    _draw_tail(c, (x - 12.0, y - 6.0), tail)
    c.sprite(x - 15, y - 32, PROPS["sheet"])
    _draw_hat(c, x - 14, y - 35, 0, look, True)
    rows = (".XXXX.", "XXXXXX", "XXXXXX", "XXXXXX", ".XXXX.")
    c.sprite(x - 9, y - 22, rows)
    c.sprite(x + 4, y - 22, rows)
    for left in (x - 9, x + 4):
        c.sprite(left + 2 + look.gaze[0], y - 21, ("WW", "WW", "WW"))
    if look.eyes == "wide":
        c.sprite(x - 3, y - 16, (".XXXX.", "XXXXXX", "XXXXXX", "XXXXXX", ".XXXX."))


def _draw_balloon(c: Canvas, balloon: tuple[float, float, float, str], lift: float) -> None:
    x, y, size, letter = balloon
    reach = math.ceil(size)
    edge = "R" if letter == "r" else "b"
    for dy in range(-reach, reach + 1):
        for dx in range(-reach, reach + 1):
            far = dx * dx + dy * dy
            if far <= size * size:
                shade = far > (size - 1.3) * (size - 1.3) and dx + dy > 0
                glint = abs(dx + size * 0.45) < 1.0 and abs(dy + size * 0.45) < 1.0
                c.put(nearest(x) + dx, nearest(y - lift) + dy, "W" if glint else edge if shade else letter)


def _draw_box(c: Canvas, p: dict[str, float], look: Look, tail: list[float]) -> None:
    """Under a carton: a slot of eyes, two ears through the lid, and a tail."""
    x, y = nearest(p["bx"]), -nearest(p["lift"])
    _draw_tail(c, (x - 13.0, y - 4.0), tail)
    c.sprite(x - 16, y - 24, PROPS["carton"])
    c.sprite(x - 12, y - 29, EARS["twitch"] if look.twitch else EARS["up"])
    c.sprite(x + 6, y - 29, EARS["up"], flip=True)
    if look.costume is not None and not look.costume.bubble:
        _draw_hat(c, x - 14, y - 30, 0, look, True)
    back, front = EYES[look.eyes]
    c.sprite(x - 9 + 2 * look.gaze[0], y - 16, back)
    c.sprite(x + 3 + 2 * look.gaze[0], y - 16, front)


def _tumble(c: Canvas, quarter: int, middle: int) -> None:
    """Turns the whole picture backwards by quarters about a point ``middle`` cells up."""
    before = [list(row) for row in c.cells]
    for y in range(-ROWS, 0):
        for x in range(-COLUMNS // 2, COLUMNS // 2):
            dx, dy = x, y + middle
            for _ in range(quarter):
                dx, dy = -dy, dx
            column, row = dx + COLUMNS // 2, dy - middle + ROWS
            inside = 0 <= row < ROWS and 0 <= column < COLUMNS
            c.cells[y + ROWS][x + COLUMNS // 2] = before[row][column] if inside else "."


def _spin(c: Canvas, degrees: float, middle: int) -> None:
    """Turns the whole picture forwards, by any angle, about a point ``middle`` cells up."""
    before = [list(row) for row in c.cells]
    across, down = math.cos(math.radians(degrees)), math.sin(math.radians(degrees))
    for y in range(-ROWS, 0):
        for x in range(-COLUMNS // 2, COLUMNS // 2):
            dx, dy = x + 0.5, y + 0.5 + middle
            column = nearest(dx * across + dy * down - 0.5) + COLUMNS // 2
            row = nearest(dy * across - dx * down - 0.5) - middle + ROWS
            inside = 0 <= row < ROWS and 0 <= column < COLUMNS
            c.cells[y + ROWS][x + COLUMNS // 2] = before[row][column] if inside else "."


def _settle(c: Canvas) -> None:
    """Lowers the whole picture until something of it is on the ground: rolling, or flat out."""
    before = [list(row) for row in c.cells]
    foot = 0
    for row in range(ROWS):
        for column in range(COLUMNS):
            if before[row][column] != ".":
                foot = row + 1
    empty = ROWS - foot
    for row in range(ROWS):
        for column in range(COLUMNS):
            c.cells[row][column] = before[row - empty][column] if row >= empty else "."


def _draw_lights(c: Canvas, t: float) -> None:
    """A mirror ball's spots, wandering over the latex."""
    for i in range(9):
        x = nearest(20.0 * math.sin(t * 1.3 + i * 2.1))
        y = -4 - nearest(12.0 + 11.0 * math.sin(t * 0.9 + i * 1.3))
        for dx, dy in ((0, 0), (1, 0), (0, 1), (1, 1)):
            if c.get(x + dx, y + dy) in "KHG":
                c.put(x + dx, y + dy, "yapr"[i % 4])


def _draw_rim(c: Canvas) -> None:
    edges = []
    for r, row in enumerate(c.cells):
        if "u" not in row and "W" not in row:
            continue
        for x, letter in enumerate(row):
            if letter not in ("u", "W") or not 0 < r < ROWS - 1 or not 0 < x < COLUMNS - 1:
                continue
            around = ((r, x - 1), (r, x + 1), (r - 1, x), (r + 1, x))
            empty = [(y, k) for y, k in around if c.cells[y][k] == "."]
            if 0 < len(empty) < 3:  # a wisp of steam stays a wisp
                for y, k in empty:
                    edges.append((y, k, RIM[letter]))
    for y, k, letter in edges:
        c.cells[y][k] = letter


def _draw_smoke(c: Canvas, size: float, x: float) -> None:
    """A cartoon cloud over all of him, boiling."""
    beat = nearest(size * 1000.0) % 7
    for i in range(11):
        angle = i * 2.4 + beat
        across, up = 13.0 * math.cos(angle), 10.0 * math.sin(angle * 1.7)
        _disc(c, x + across * size, -14.0 + up * size, (8.0 + (i + beat) % 3) * size, i % 3 == 0)


def _disc(c: Canvas, x: float, y: float, radius: float, dark: bool) -> None:
    reach = math.ceil(radius)
    for dy in range(-reach, reach + 1):
        for dx in range(-reach, reach + 1):
            if dx * dx + dy * dy <= radius * radius:
                shade = dark or dx + dy > radius * 0.8
                c.put(nearest(x) + dx, min(-1, nearest(y) + dy), "U" if shade else "u")


def _sparkle(c: Canvas, x: int, y: int, size: int) -> None:
    for i in range(-size, size + 1):
        c.put(x + i, y, "x")
        c.put(x, y + i, "x")
    c.put(x, y, "W")


def tail_shape(pose: dict[str, float]) -> list[float]:
    """The angle each bone of the tail rests at, in radians: straight out of the hips for a
    stretch, then curling up."""
    return [math.radians(min(pose["tu"], pose["ta"] + pose["tc"] * max(0, i - 3)) + pose["tt"] * max(0, i - 8))
            for i in range(TAIL_BONES)]


Pose = dict[str, float]


def between(t: float, start: float, end: float) -> float:
    """0 before ``start``, 1 after ``end``, smoothly up in between."""
    u = max(0.0, min(1.0, (t - start) / (end - start)))
    return u * u * (3.0 - 2.0 * u)


def wander(t: float, seed: float) -> float:
    """A slow drift between about -1 and 1 that never quite repeats."""
    return (math.sin(t * 0.73 + seed) + 0.6 * math.sin(t * 1.37 + 2.1 * seed) + 0.35 * math.sin(t * 2.9 + 0.7 * seed)) / 1.6


def pick(slot: int, count: int) -> int:
    """A number below ``count`` for each stretch of time: scattered, but always the same."""
    return (slot * 7919 + 13) * 104729 % 2147483647 // 1009 % count


def foot_at(phase: float, stride: float, height: float) -> tuple[float, float]:
    """Where a walking foot is: planted and passing back for half the cycle, then swung forward."""
    u = phase - math.floor(phase)
    if u < 0.5:
        return stride * (1.0 - 4.0 * u), 0.0
    v = (u - 0.5) * 2.0
    return stride * (2.0 * v - 1.0), height * math.sin(math.pi * v)
