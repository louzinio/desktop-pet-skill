#!/usr/bin/env python3
"""Shows a skin without running an app: pictures and animations of it, drawn from the core.

    python preview_skin.py --out all.png                              # every skin, standing
    python preview_skin.py --skin chef --act pancake --out strip.png  # an act as a film strip
    python preview_skin.py --skin amir,chef --act saw,flip --out a.gif  # side by side, moving
    python preview_skin.py --skin chef --check                        # look for drawing mistakes

Look at the picture after every change to a drawing, at full size and enlarged (--zoom): what
reads well as letters often does not as a cat. --act also takes a mood: idle, walk, sleep, held,
happy, sad, angry. --background takes a colour: try a white one and a black one.

--check plays everything a skin does and reports letters without a colour, frames of another
size, and - for the puppet - an act or a mood in which he hardly moves.
No dependencies: it writes the PNG and the GIF itself."""

from __future__ import annotations

import argparse
import struct
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "assets" / "python"))

from desktop_pet.core import (  # noqa: E402
    EVERYDAY_ACTS,
    PROPS,
    SKINS,
    Bounds,
    Ledge,
    Mood,
    Mulberry32,
    Pet,
    act_view,
    cells,
    frame,
)

FLOOR = Ledge(300.0, 1000.0, 700.0)
BOUNDS = Bounds(0.0, 0.0, 1300.0, 900.0)
AWAY = (-5000.0, -5000.0)
MOODS = ("idle", "walk", "sleep", "held", "happy", "sad", "angry")
WIDTH, HEIGHT, FEET = 160, 150, 138
STEP = 1 / 60
Picture = list[list[int]]


def standing(skin: str) -> Pet:
    pet = Pet(960.0, 700.0, rng=Mulberry32(1))
    pet.skin = SKINS[skin]
    pet.ledge, pet.mood, pet.timer = FLOOR, Mood.IDLE, 1e9
    pet.step(STEP, [FLOOR], AWAY, BOUNDS)
    return pet


def scene(skin: str, act: str, seconds: float, every: float):
    """The pet, once per ``every`` seconds of the act or mood."""
    pet = standing(skin)
    if act == "walk":
        pet.x, pet.mood, pet.facing = 400.0, Mood.WALK, 1
    elif act == "sleep":
        pet.mood = Mood.SLEEP
    elif act == "held":
        pet.grab()
    elif act in ("happy", "sad", "angry"):
        pet.feel(act, seconds)
    elif act != "idle" and not pet.perform(act):
        raise SystemExit(f"{skin} has no act {act!r}")
    due = 0.0
    for i in range(int(seconds * 60)):
        if act == "held":
            pet.drag_to(700.0, 640.0)
        pet.step(STEP, [FLOOR], AWAY, BOUNDS)
        if i * STEP >= due:
            due += every
            yield pet


def length(skin: str, act: str) -> float:
    return {**EVERYDAY_ACTS, **SKINS[skin].acts}.get(act, 4.0) + (3.0 if act in ("mug", "hang") else 0.2)


def colour(text: str) -> int:
    return int(text.lstrip("#"), 16)


def draw(pet: Pet, background: int) -> Picture:
    """One picture of 160 x 150: the pet, what it works on, and nothing else around it."""
    picture = [[background] * WIDTH for _ in range(HEIGHT)]
    dx = round(pet.x) - pet.x
    view = act_view(pet)

    def fill(left: float, top: float, width: float, height: float, ink: int) -> None:
        for y in range(max(0, round(top)), min(HEIGHT, round(top + height))):
            for x in range(max(0, round(left)), min(WIDTH, round(left + width))):
                picture[y][x] = ink

    feet = FEET + max(-60.0, min(12.0, pet.y - 700.0)) if pet.act in ("hang",) else FEET
    left, top, across, down = cells(pet, WIDTH / 2 + dx, feet)
    for r, row in enumerate(frame(pet)):
        for c, letter in enumerate(row):
            if letter in pet.skin.palette:
                fill(left + (c + view.shift.get(r, 0)) * across, top + r * down, across, down, colour(pet.skin.palette[letter]))
    for name, x, y, _alpha in view.props:
        grid, palette = PROPS[name]
        for r, row in enumerate(grid):
            for c, letter in enumerate(row):
                if letter in palette:
                    fill(WIDTH / 2 + x + (c - len(row) / 2) * 3, feet + y + (r - len(grid) / 2) * 3, 3, 3, colour(palette[letter]))
    return picture


def tiled(pictures: list[Picture], columns: int, background: int) -> Picture:
    out: Picture = []
    for at in range(0, len(pictures), columns):
        line = pictures[at : at + columns]
        line += [[[background] * WIDTH] * HEIGHT] * (columns - len(line))
        out += [sum((picture[y] for picture in line), []) for y in range(HEIGHT)]
    return out


def enlarged(picture: Picture, zoom: int) -> Picture:
    return [[ink for ink in row for _ in range(zoom)] for row in picture for _ in range(zoom)]


def png(picture: Picture) -> bytes:
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    lines = b"".join(b"\0" + b"".join(ink.to_bytes(3, "big") for ink in row) for row in picture)
    size = struct.pack(">IIBBBBB", len(picture[0]), len(picture), 8, 2, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", size) + chunk(b"IDAT", zlib.compress(lines, 9)) + chunk(b"IEND", b"")


def gif(pictures: list[Picture], hundredths: int) -> bytes:
    inks = sorted({ink for picture in pictures for row in picture for ink in set(row)})
    if len(inks) > 255:
        raise SystemExit("too many colours for a GIF: fewer skins at once, please")
    index = {ink: i for i, ink in enumerate(inks)}
    table = b"".join(ink.to_bytes(3, "big") for ink in inks).ljust(768, b"\0")
    width, height = len(pictures[0][0]), len(pictures[0])
    out = [b"GIF89a", struct.pack("<HHBBB", width, height, 0xF7, 0, 0), table, b"!\xff\x0bNETSCAPE2.0\x03\x01\0\0\0"]
    before: Picture | None = None
    for picture in pictures:
        # Only the part that changed; what is left of the last picture stays.
        rows = [y for y in range(height) if before is None or picture[y] != before[y]] or [0]
        top, bottom = rows[0], rows[-1] + 1
        changed = [[x for x in range(width) if picture[y][x] != before[y][x]] for y in rows] if before else [[0, width - 1]]
        left = min((line[0] for line in changed if line), default=0)
        right = max((line[-1] for line in changed if line), default=0) + 1
        out.append(struct.pack("<BBBBHBB", 0x21, 0xF9, 4, 4, hundredths, 0, 0))
        out.append(struct.pack("<BHHHHB", 0x2C, left, top, right - left, bottom - top, 0))
        out.append(squeezed([index[ink] for y in range(top, bottom) for ink in picture[y][left:right]]))
        before = picture
    return b"".join(out) + b";"


def squeezed(pixels: list[int]) -> bytes:
    """GIF's own compression (LZW), in blocks."""
    bits = size = 0
    out = bytearray()
    codes: dict[tuple[int, int], int] = {}
    after, wide = 258, 9

    def emit(code: int) -> None:
        nonlocal bits, size
        bits |= code << size
        size += wide
        while size >= 8:
            out.append(bits & 255)
            bits >>= 8
            size -= 8

    emit(256)
    run = pixels[0]
    for pixel in pixels[1:]:
        known = codes.get((run, pixel))
        if known is not None:
            run = known
            continue
        emit(run)
        codes[run, pixel] = after
        after += 1
        if after > 1 << wide:
            wide += 1
        if after == 4096:
            wide = 12
            emit(256)
            codes, after, wide = {}, 258, 9
        run = pixel
    emit(run)
    emit(257)
    if size:
        out.append(bits & 255)
    blocks = b"".join(bytes([len(out[i : i + 255])]) + bytes(out[i : i + 255]) for i in range(0, len(out), 255))
    return b"\x08" + blocks + b"\0"


def problems(skin: str) -> list[str]:
    """What is wrong with how a skin is drawn, over everything it does."""
    out = []
    puppet = SKINS[skin].rig is not None
    acts = [act for act in (*MOODS, *EVERYDAY_ACTS, *SKINS[skin].acts) if act != "oops" or SKINS[skin].has_back]
    size = None
    for act in acts:
        seen = set()
        for pet in scene(skin, act, length(skin, act), 0.1):
            rows = frame(pet)
            seen.add(tuple(rows))
            size = size or (len(rows), len(rows[0]))
            if {len(row) for row in rows} != {size[1]} or len(rows) != size[0]:
                out.append(f"{skin} {act}: a frame that is not {size[1]} x {size[0]}")
                break
            strange = set("".join(rows)) - set(pet.skin.palette) - {"."}
            if strange:
                out.append(f"{skin} {act}: no colour for {' '.join(sorted(strange))}")
                break
        if puppet and len(seen) < 5:
            out.append(f"{skin} {act}: hardly moves")
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--skin", help="one, or several with commas; all of them if left out")
    parser.add_argument("--act", default="idle", help="an act or a mood; with several skins, one for each")
    parser.add_argument("--out", type=Path, help="a .png or a .gif")
    parser.add_argument("--zoom", type=int, default=0, help="how much to enlarge")
    parser.add_argument("--background", default="#EFE9DF")
    parser.add_argument("--columns", type=int, default=0)
    parser.add_argument("--seconds", type=float, help="how much of it")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    skins = args.skin.split(",") if args.skin else list(SKINS)
    unknown = [skin for skin in skins if skin not in SKINS]
    if unknown:
        parser.error(f"no skin {unknown[0]!r}; there are: {', '.join(SKINS)}")
    if args.check:
        found = [problem for skin in skins for problem in problems(skin)]
        print("\n".join(found) or "nothing wrong")
        return 1 if found else 0
    if args.out is None:
        parser.error("say where to: --out picture.png")
    acts = args.act.split(",")
    many = max(len(skins), len(acts))
    pairs = [(skins[i % len(skins)], acts[i % len(acts)]) for i in range(many)]
    background = colour(args.background)
    if args.out.suffix == ".gif":
        seconds = args.seconds or max(length(*pair) for pair in pairs)
        films = [[draw(pet, background) for pet in scene(skin, act, seconds, 0.1)] for skin, act in pairs]
        columns = args.columns or min(4, many)
        count = max(map(len, films))
        data = gif([enlarged(tiled([film[i % len(film)] for film in films], columns, background), args.zoom or 1)
                    for i in range(count)], 10)
    else:
        if many == 1:
            seconds = args.seconds or length(*pairs[0])
            pictures = [draw(pet, background) for pet in scene(*pairs[0], seconds, seconds / 12)][:12]
        else:
            pictures = [draw(list(scene(skin, act, 0.8, 0.79))[-1], background) if act == "idle"
                        else draw(list(scene(skin, act, length(skin, act) / 2, 0.5))[-1], background) for skin, act in pairs]
        data = png(enlarged(tiled(pictures, args.columns or min(6, len(pictures)), background), args.zoom or 2))
    args.out.write_bytes(data)
    print(f"wrote {args.out} ({len(data) // 1024} KB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
