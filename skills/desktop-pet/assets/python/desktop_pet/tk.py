"""Tkinter adapter for the desktop pet.

    from desktop_pet.tk import TkPet
    pet = TkPet(root)        # root is the app's Tk() or a Toplevel
    pet.start()

Tk widgets cannot be transparent, so the pet is drawn as a handful of small coloured
frames -- one per block of same-coloured pixels -- placed over the window, and only the
ones that changed are touched. Everything else in the window stays clickable, and a
right-click on the pet opens the skin menu. The body, the face, the feelings, the tears,
puffs, dust, hearts and veins, the act props, the fly, the dizzy stars and the thinking dots are drawn,
and what it says comes up in a small label over its head; the text marks ("!", "z"...)
are not drawn.
"""

from __future__ import annotations

import math
import time
import tkinter as tk
from collections.abc import Callable, Iterable

from .core import GNSS_ACTS, PROPS, SKINS, Bounds, Ledge, Pet, act_view, cells, frame, runs, skin_named

FRAME_MS = 16
PERCH_REFRESH_S = 0.5
MIN_PERCH = 56
DEFAULT_PERCHES = frozenset({
    "Button", "TButton", "Entry", "TEntry", "TCombobox", "Spinbox", "TSpinbox", "Text", "Listbox",
    "Treeview", "TNotebook", "TProgressbar", "Labelframe", "TLabelframe", "Scale", "TScale",
    "Checkbutton", "TCheckbutton", "Radiobutton", "TRadiobutton", "Canvas", "Label", "TLabel",
    "Menubutton", "TMenubutton",
})
_SHAPES = {
    "heart": ((".x.x.", "xxxxx", ".xxx.", "..x.."), "#E0557A"),
    "vein": ((".x.x.", "xx.xx", ".....", "xx.xx", ".x.x."), "#C8432B"),
}
_TEAR = "#5DB8F0"
_PUFF = "#7D8691"
_DOT_ON = "#7A8BA8"
_DOT_OFF = "#C9CED6"
_DUST = "#D9B07A"
_FLY = "#2B2B33"
_STAR = "#F2B632"
_PROP_PIXEL = 3


def _blocks(rows: list[str], solid: bool) -> list[tuple[int, int, int, int, str]]:
    """The picture as few rectangles: row, column, height, width, letter. ``solid`` lays the
    whole silhouette first, in its commonest letter, and the other letters over it."""
    if not solid:
        return [(r, c, 1, n, letter) for r, c, n, letter in runs(rows)]
    drawn = "".join(rows).replace(".", "")
    ground = max(set(drawn), key=drawn.count, default=".")
    shape = ["".join("." if letter == "." else ground for letter in row) for row in rows]
    detail = [row.replace(ground, ".") for row in rows]
    out = []
    for layer in (shape, detail):
        open_blocks: dict[tuple[int, int, str], list[int]] = {}
        for r, c, n, letter in runs(layer):
            block = open_blocks.get((c, n, letter))
            if block is not None and block[0] + block[1] == r:
                block[1] += 1
            else:
                open_blocks[c, n, letter] = block = [r, 1, c, n]
                out.append((block, letter))
    return [(r, c, height, width, letter) for (r, height, c, width), letter in out]


class TkPet:
    def __init__(self, root, skin: str = "amir", acts: dict | str | None = None,
                 perches: Iterable[str] | Callable | None = None,
                 on_skin: Callable[[str], None] | None = None) -> None:
        self.root = root
        self._on_skin = on_skin
        self.pet = Pet(0.0, 0.0)
        self.pet.skin = skin_named(skin)
        self.pet.acts = dict(GNSS_ACTS if acts == "gnss" else (acts or {}))
        self._perch_test = perches if callable(perches) else None
        self._perch_classes = frozenset(perches) if perches is not None and not callable(perches) else DEFAULT_PERCHES
        self._pool: list[tk.Frame] = []
        self._shown: list[tuple | None] = []
        self._colours: list[str] = []
        self._used = 0
        self._rows: list[str] | None = None
        self._blocks: list[tuple[int, int, int, int, str]] = []
        self._perches: list = []
        self._perches_age = PERCH_REFRESH_S
        self._last = 0.0
        self._job = None
        self._samples: list[tuple[float, float, float]] = []
        self._grip = (0.0, 0.0)
        self._bubble: tk.Label | None = None

    # -- the app's side ------------------------------------------------------------------

    def start(self) -> None:
        self.root.update_idletasks()
        self.pet.x, self.pet.y = self.root.winfo_width() / 2, -60.0
        self._last = time.monotonic()
        self._job = self.root.after(FRAME_MS, self._tick)

    def stop(self) -> None:
        if self._job is not None:
            self.root.after_cancel(self._job)
            self._job = None
        self._used = 0
        self._hide_unused()
        if self._bubble is not None:
            self._bubble.place_forget()

    def set_skin(self, key: str) -> None:
        self.pet.skin = skin_named(key)

    def skin_menu(self) -> tk.Menu:
        menu = tk.Menu(self.root, tearoff=0)
        for place, skin in enumerate(SKINS.values()):
            if place == 2:  # his two selves, then his clothes
                menu.add_separator()
            menu.add_command(label=("• " if skin is self.pet.skin else "   ") + skin.name,
                             command=lambda key=skin.key: self._chose(key))
        return menu

    def _pick_skin(self, event) -> None:
        self.skin_menu().tk_popup(event.x_root, event.y_root)

    def _chose(self, key: str) -> None:
        if key != self.pet.skin.key:
            self.set_skin(key)
            self.pet.cheer()
            if self._on_skin is not None:
                self._on_skin(key)

    # -- each frame ------------------------------------------------------------------------

    def _tick(self) -> None:
        self._job = self.root.after(FRAME_MS, self._tick)
        now = time.monotonic()
        dt, self._last = now - self._last, now
        if not self.root.winfo_viewable():
            return
        self._perches_age += dt
        if self._perches_age >= PERCH_REFRESH_S:
            self._perches = list(self._find_perches(self.root))
            self._perches_age = 0.0
            for tile in self._pool:  # above whatever the app has added since
                tile.lift()
        self.pet.step(dt, self._ledges(), self._cursor(), self._bounds())
        self._draw()

    def _is_perch(self, widget) -> bool:
        if self._perch_test is not None:
            return bool(self._perch_test(widget))
        return widget.winfo_class() in self._perch_classes

    def _find_perches(self, parent):
        for widget in parent.winfo_children():
            if widget in self._pool or isinstance(widget, (tk.Toplevel, tk.Menu)):
                continue
            if widget.winfo_ismapped() and widget.winfo_width() >= MIN_PERCH and self._is_perch(widget):
                yield widget
            yield from self._find_perches(widget)

    def _local(self, widget) -> tuple[int, int]:
        return widget.winfo_rootx() - self.root.winfo_rootx(), widget.winfo_rooty() - self.root.winfo_rooty()

    def _ledges(self) -> list[Ledge]:
        width, height = self.root.winfo_width(), self.root.winfo_height()
        ledges = [Ledge(0.0, float(width), float(height))]
        for widget in self._perches:
            try:
                if not widget.winfo_ismapped():
                    continue
                x, y = self._local(widget)
                right = min(x + widget.winfo_width(), width)
            except tk.TclError:
                continue
            left = max(x, 0)
            if 0 < y < height and right - left >= MIN_PERCH:
                ledges.append(Ledge(float(left), float(right), float(y), widget))
        return ledges

    def _cursor(self) -> tuple[float, float]:
        x, y = self.root.winfo_pointerxy()
        return float(x - self.root.winfo_rootx()), float(y - self.root.winfo_rooty())

    def _bounds(self) -> Bounds:
        return Bounds(0.0, 0.0, float(self.root.winfo_width()), float(self.root.winfo_height()))

    # -- drawing ---------------------------------------------------------------------------

    def _tile(self, x: float, y: float, width: float, height: float, colour: str) -> None:
        if self._used == len(self._pool):
            tile = tk.Frame(self.root, borderwidth=0, highlightthickness=0, cursor="hand2", takefocus=0)
            tile.bind("<ButtonPress-1>", self._press)
            tile.bind("<B1-Motion>", self._move)
            tile.bind("<ButtonRelease-1>", self._release)
            tile.bind("<Double-Button-1>", self._double)
            for button in ("<Button-3>", "<Button-2>"):  # the right one is 2 on a Mac
                tile.bind(button, self._pick_skin)
            self._pool.append(tile)
            self._shown.append(None)
            self._colours.append("")
        index = self._used
        self._used += 1
        if self._colours[index] != colour:
            self._colours[index] = colour
            self._pool[index].configure(background=colour)
        place = (round(x), round(y), max(1, round(width)), max(1, round(height)))
        if self._shown[index] != place:
            self._shown[index] = place
            self._pool[index].place(x=place[0], y=place[1], width=place[2], height=place[3])

    def _hide_unused(self) -> None:
        for index in range(self._used, len(self._pool)):
            if self._shown[index] is not None:
                self._shown[index] = None
                self._pool[index].place_forget()

    def _draw(self) -> None:
        self._used = 0
        pet = self.pet
        rows = frame(pet)
        palette = pet.skin.palette
        left, top, across, down = cells(pet, pet.x, pet.y)
        if rows is not self._rows:  # a rig's picture changes 20 times a second, not 60
            self._rows, self._blocks = rows, _blocks(rows, pet.skin.rig is not None)
        for r, c, height, width, cell in self._blocks:
            self._tile(left + c * across, top + r * down, width * across, height * down, palette[cell])
        view = act_view(pet)
        for name, x, y, alpha in view.props:
            if alpha < 0.5:
                continue
            grid, colours = PROPS[name]
            prop_left = pet.x + x - len(grid[0]) * _PROP_PIXEL / 2
            prop_top = pet.y + y - len(grid) * _PROP_PIXEL / 2
            for r, row in enumerate(grid):
                for c, mark in enumerate(row):
                    if mark in colours:
                        self._tile(prop_left + c * _PROP_PIXEL, prop_top + r * _PROP_PIXEL,
                                   _PROP_PIXEL, _PROP_PIXEL, colours[mark])
        if view.fly is not None:
            self._tile(pet.x + view.fly[0] - 1.5, pet.y + view.fly[1] - 1.5, 3, 3, _FLY)
        if view.stars is not None:
            for i in range(3):
                phase = view.stars + i * 2.0 * math.pi / 3
                self._tile(pet.x + 20 * math.cos(phase) - 2, pet.y - pet.skin.height - 6 + 5 * math.sin(phase) - 2,
                           4, 4, _STAR)
        self._say(view.speech)
        dots = view.dots
        if dots is not None:
            for i in range(3):
                self._tile(pet.x - 11 + i * 8, pet.y - pet.skin.height - 12, 5, 5, _DOT_ON if i < dots else _DOT_OFF)
        for particle in pet.particles:
            x, y = pet.x + particle.x, pet.y + particle.y
            if particle.kind == "tear":
                self._tile(x - 1.5, y, 3, 5, _TEAR)
            elif particle.kind == "dust":
                self._tile(x - 1.5, y - 1.5, 3, 3, _DUST)
            elif particle.kind == "puff":
                size = 4 + (0.6 - particle.life) * 10
                self._tile(x - size / 2, y - size / 2, size, size, _PUFF)
            elif particle.kind in _SHAPES:
                shape, colour = _SHAPES[particle.kind]
                for r, row in enumerate(shape):
                    for c, mark in enumerate(row):
                        if mark == "x":
                            self._tile(x - 7.5 + c * 3, y + r * 3, 3, 3, colour)
        self._hide_unused()

    def _say(self, text: str | None) -> None:
        """What it says, in a label over its head -- Tk has no transparent text to float."""
        if not text:
            if self._bubble is not None:
                self._bubble.place_forget()
            return
        if self._bubble is None:
            self._bubble = tk.Label(self.root, background="#FFFFFF", foreground="#16161C", borderwidth=1,
                                    relief="solid", padx=6, pady=2, font=("TkDefaultFont", 9, "bold"),
                                    wraplength=150, takefocus=0)
        self._bubble.configure(text=text)
        self._bubble.update_idletasks()
        width, height = self._bubble.winfo_reqwidth(), self._bubble.winfo_reqheight()
        self._bubble.place(x=round(self.pet.x - width / 2), y=round(self.pet.y - self.pet.skin.height - 16 - height))
        self._bubble.lift()

    # -- picking it up ---------------------------------------------------------------------

    def _double(self, _event) -> None:
        self.pet.poke()
        if self.pet.speech is None:
            self.pet.cheer()

    def _press(self, event) -> None:
        self.pet.poke()
        x, y = event.x_root - self.root.winfo_rootx(), event.y_root - self.root.winfo_rooty()
        self._grip = (self.pet.x - x, self.pet.y - y)
        self._samples = [(time.monotonic(), float(x), float(y))]
        self.pet.grab()

    def _move(self, event) -> None:
        if not self._samples:
            return
        x, y = event.x_root - self.root.winfo_rootx(), event.y_root - self.root.winfo_rooty()
        self.pet.drag_to(x + self._grip[0], y + self._grip[1])
        now = time.monotonic()
        self._samples = [s for s in self._samples if now - s[0] < 0.1] + [(now, float(x), float(y))]

    def _release(self, _event) -> None:
        if not self._samples:
            return
        first, last = self._samples[0], self._samples[-1]
        span = last[0] - first[0]
        self.pet.throw(*(((last[1] - first[1]) / span, (last[2] - first[2]) / span) if span > 0 else (0.0, 0.0)))
        self._samples = []
