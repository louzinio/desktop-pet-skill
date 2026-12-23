"""Amir Latex, finely drawn: a small pixel puppet, with no GUI dependency.

The core steps a `Rig` along with the pet; the rig eases a pose (joints, in cells) towards the
one the pet's mood or act calls for, and composes it into rows of palette letters. The head,
torso and hands are drawn by hand; the limbs and the tail are drawn from their joints, on the
pixel grid. See references/drawing.md for how to change him or draw someone else this way.

Everything is drawn facing right, then mirrored: x grows forwards from the middle of the body,
y grows downwards and the ground is 0, so the lowest row of cells is y = -1.
"""

from __future__ import annotations

import math

COLUMNS, ROWS = 60, 50
FRAME_S = 1 / 20
"""He is redrawn this often: crisp steps on the grid, not a shimmer of half moves."""

PALETTE = {
    "K": "#15151C", "D": "#07070B", "H": "#2D3242", "G": "#6F7D9C", "L": "#DCE7FA",
    "S": "#EFC1A1", "s": "#C98D6E", "W": "#FFFFFF", "w": "#C5CEDD", "M": "#6E2430", "T": "#E4775F",
    "Z": "#D3D9E4", "z": "#8B95A8", "C": "#B9C3D4", "b": "#F2789A", "x": "#FFF3B8",
}
"""K latex, D its deepest shade, H G L its sheen, S s skin, W w teeth, eyes and paper, M mouth,
T tongue, Z z zip and buckle, C claws, b blush, x a sparkle."""
SPARKLE = "x"
ANGRY = {"S": "T", "s": "M"}

ACTS: dict[str, float] = {"mug": 5.2, "hang": 5.0, "polish": 4.6}
"""His own, besides everyone's: pushes a mug off the edge, dangles from it, shines his suit."""
HANG_DROP, HANG_OUT = 74.0, 20.0
"""How far below the edge, and beyond it, his feet are while he dangles (px)."""
HANG_FROM, HANG_UNTIL = 0.9, 3.9
MUG_PUSHES = (1.5, 2.3, 3.0)
"""When he nudges the mug; the last one sends it over."""


def _r(value: float) -> int:
    return math.floor(value + 0.5)


# -- the parts -------------------------------------------------------------------------------

EAR = {
    "up": ("K....", "KK...", "KHK..", "KHHK.", "KKHHK"),
    "back": (".....", ".....", "KK...", "KHKK.", ".KHHK"),
    "droop": (".....", ".....", ".....", "KKKK.", "KHHKK"),
}
SKULL = (
    "......KKKKKKKKKKKKKKKK......",
    "...KKKKKKKKKKKKKKKKKKKKKK...",
    "..KKKKKKKKKKKKKKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK.",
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
SHEEN = ("..LLLL", ".LLGG.", ".LG...", ".G....")
FACE = (
    ".sSSSSS....SSSSSs.",
    "sSSSSSSS..SSSSSSSs",
    "SSSSSSSSSSSSSSSSSS",
    "SSSSSSSSSSSSSSSSSS",
    "sSSSSSSSSSSSSSSSSs",
    ".sSSSSSSSSSSSSSSs.",
    "...sSSSSSSSSSSs...",
)
"""What the mask leaves bare: cheeks, mouth and chin, with the mask's point over the nose."""
MOUTHS = {
    "grin": ("M............M", "MWWWWWWWWWWWWM", ".MWwWWwwWWwWM.", "..MWWWWWWWWM..", "....MMMMMM...."),
    "laugh": ("MMMMMMMMMMMMMM", "MWWWWWWWWWWWWM", ".MMMMMMMMMMMM.", "..MMTTTTTTMM..", "...MMMMMMMM..."),
    "smile": ("..............", ".M..........M.", "..MMMMMMMMMM..", "..............", ".............."),
    "teeth": ("..............", ".MMMMMMMMMMMM.", ".MWWMWWWWMWWM.", ".MWWMWWWWMWWM.", ".MMMMMMMMMMMM."),
    "sad": ("..............", "...MMMMMMMM...", "..M........M..", ".M..........M.", ".............."),
    "yawn": ("....MMMMMM....", "...MMMMMMMM...", "...MMMMMMMM...", "...MMTTTTMM...", "....MMTTMM...."),
    "o": ("..............", ".....MMMM.....", ".....MMMM.....", ".....MMMM.....", ".............."),
    "wobble": ("..............", "..............", "..MM..MM..MM..", ".M..MM..MM..M.", ".............."),
    "lick": ("..............", ".M..........M.", "..MMMMMMMMMM..", "......TTTT....", ".......TT....."),
    "nap": ("..............", "..............", "....s....s....", ".....ssss.....", ".............."),
    "smirk": ("...........M..", "..........MWM.", "...MMMMMMMWM..", "....MWWWWMM...", "..............")
}
EYES = {
    # The nearer eye; the other is its mirror image. "p" is where the pupil may go.
    "open": ("....WW", ".WWWWW", "WWWWW.", ".WWW.."),
    "wide": (".WWWW.", "WWWWWW", "WWWWWW", ".WWWW."),
    "half": ("......", "......", "WWWWWW", ".WWWW."),
    "angry": ("......", "WW....", "WWWWW.", ".WWWWW"),
    "sad": ("......", "....WW", ".WWWWW", "WWWWW."),
    "shut": ("......", "......", "G....G", ".GGGG."),
    "happy": ("......", "..WW..", ".W..W.", "W....W"),
    "dizzy": ("W...W.", ".W.W..", "..W...", ".W.W.."),
    "wince": ("WW....", "..WW..", "..WW..", "WW...."),
}
SHADES = (
    "DDDDDDDDDDDDDDDDDDDDDDDD",
    ".DLLDDDDDD....DLLDDDDDD.",
    ".DLDDDDDDD....DLDDDDDDD.",
    "..DDDDDDD......DDDDDDD..",
)
TORSO = (
    "...KKKKKKKKKK...",
    ".KKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKK",
    ".KKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKK..",
    "..KKKKKKKKKKKK..",
    "..HHHHHHHHHHHH..",
    "..KKKKKKKKKKKK..",
    "..KKKKKKKKKKKK..",
)
BALL = (
    ".........KKKKKKKKK...........",
    "......KKKKKKKKKKKKKKK........",
    "....KKKKKKKKKKKKKKKKKKK......",
    "..KKKKKKKKKKKKKKKKKKKKKKK....",
    ".KKKKKKKKKKKKKKKKKKKKKKKKK...",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKK..",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKK.",
)

TAIL_BONES = 10
TAIL_STEP = 2.2
