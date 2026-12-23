"""The pet as a program of its own, for an app in any language - or for no app at all.

    python -m desktop_pet                                # on the desktop
    python -m desktop_pet --window "My App" --skin chef  # on that window's top edge as well
    python -m desktop_pet --pid 4242 --listen            # started by the app, which talks to it

It needs a Qt for Python (`pip install PySide6`) and a system where a window may place itself:
Windows, macOS, X11 (on Wayland it asks for XWayland). With --listen it reads one command a
line on its standard input, and leaves when the app closes the pipe:

    happy 3 | sad 5 | angry 4        how he feels, for so many seconds
    cheer | startle                  a jump for joy | a fright
    think on | think off             three dots over his head
    act saw                          any of his acts
    skin chef                        changes his clothes
    say Saved!                       a speech bubble
    window 100 80 900 640            where the app's window is: x y width height
    perch save 140 600 120           something in it to stand on: name, x y width
    perch save off
    quit
"""

from __future__ import annotations

import argparse
import os
import queue
import sys
import threading

HELP_QT = "the pet as a program needs a Qt for Python: pip install PySide6"


def obey(pet, line: str) -> bool:
    """Does what one line asks of the pet itself; False if it is not something a pet does."""
    word, _, rest = line.strip().partition(" ")
    word, rest = word.lower(), rest.strip()
    try:
        if word in ("happy", "sad", "angry"):
            pet.feel(word, float(rest or 3.0))
        elif word == "cheer":
            pet.cheer()
        elif word == "startle":
            pet.startle()
        elif word == "think":
            pet.thinking = rest.lower() not in ("off", "0", "no")
        elif word == "act":
            pet.perform(rest)
        elif word == "say":
            pet.tell(rest)
        else:
            return False
    except ValueError:
        return False
    return True


def _arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(prog="desktop_pet", description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--skin", default="amir", help="amir, cat (the OG), or a costume: chef, astronaut...")
    parser.add_argument("--window", help="part of the title of the window to walk on")
    parser.add_argument("--pid", type=int, help="the program whose window to walk on; he leaves when it ends")
    parser.add_argument("--listen", action="store_true", help="read commands from standard input")
    parser.add_argument("--list", action="store_true", help="say which skins and acts there are")
    return parser.parse_args()


def main() -> int:
    options = _arguments()
    from .core import EVERYDAY_ACTS, SKINS

    if options.list:
        print("skins:", ", ".join(SKINS))
        print("acts:", ", ".join({**EVERYDAY_ACTS, **SKINS["amir"].acts}))
        return 0
    if os.environ.get("WAYLAND_DISPLAY") and os.environ.get("DISPLAY"):
        os.environ.setdefault("QT_QPA_PLATFORM", "xcb")
    try:
        from .qt import QApplication
    except ImportError:
        print(HELP_QT, file=sys.stderr)
        return 1
    app = QApplication(sys.argv[:1])
    app.setQuitOnLastWindowClosed(False)
    Companion = _companion()
    pet = Companion(options.skin, options.window, options.pid)
    if options.listen:
        pet.listen(sys.stdin)
    pet.start()
    return app.exec() if hasattr(app, "exec") else app.exec_()


def _companion():
    """The class, made once Qt is known to be there."""
    from .core import Ledge, skin_named
    from .outside import running, window_rect
    from .qt import DesktopPet, QApplication, QCursor, QGuiApplication

    class Companion(DesktopPet):
        def __init__(self, skin: str = "amir", title: str | None = None, pid: int | None = None) -> None:
            super().__init__(None, skin=skin)
            self._title, self._pid = title, pid
            self._lines: queue.SimpleQueue = queue.SimpleQueue()
            self._frame: tuple[float, float, float, float] | None = None
            self._told = False
            self._shelves: dict[str, tuple[float, float, float]] = {}

        def listen(self, stream) -> None:
            def read() -> None:
                for line in stream:
                    self._lines.put(line)
                self._lines.put("quit")

            threading.Thread(target=read, daemon=True).start()

        def do(self, line: str) -> bool:
            words = line.split()
            if not words:
                return True
            try:
                if words[0] == "quit":
                    self.stop()
                    QApplication.quit()
                elif words[0] == "skin":
                    if self.pet.skin is not skin_named(words[1]):
                        self.set_skin(words[1])
                elif words[0] == "window":
                    self._told, self._frame = True, tuple(float(word) for word in words[1:5])
                    return len(self._frame) == 4
                elif words[0] == "perch" and words[2] == "off":
                    self._shelves.pop(words[1], None)
                elif words[0] == "perch":
                    x, y, width = (float(word) for word in words[2:5])
                    self._shelves[words[1]] = (x, y, width)
                else:
                    return obey(self.pet, line)
            except (IndexError, ValueError):
                return False
            return True

        # -- instead of a window of its own app -----------------------------------------------

        def _host_shown(self) -> bool:
            while not self._lines.empty():
                line = self._lines.get()
                if not self.do(line):
                    print(f"desktop_pet: not a command: {line.strip()}", file=sys.stderr)
            return True

        def _find_perches(self) -> list:  # every half a second: a good time to look outside
            if self._pid is not None and not running(self._pid):
                self.do("quit")
            if not self._told and (self._title or self._pid is not None):
                self._frame = window_rect(self._title, self._pid, self._scales())
            return []

        def _notice_typing(self) -> None:
            pass

        def _enter(self) -> None:
            self._find_perches()
            area = QGuiApplication.primaryScreen().availableGeometry()
            left, top, width, _height = self._frame or (area.left(), area.top(), area.width(), 0)
            self.pet.x, self.pet.y = float(left + width / 2), float(max(area.top() + 40, top - 200))
            self._place()

        def _ledges(self) -> list[Ledge]:
            ledges = self._floors()
            if self._frame is not None and len(self._frame) == 4:
                left, top, width, _height = self._frame
                ledges.append(Ledge(left + 12.0, left + width - 12.0, top, "window"))
            for name, (x, y, width) in self._shelves.items():
                ledges.append(Ledge(x, x + width, y, sys.intern(f"perch {name}")))
            return ledges

        def _scales(self) -> list[tuple[float, float, float, float, float]]:
            """Each screen: left, top, width, height and how many real pixels one of Qt's is."""
            return [(area.left(), area.top(), area.width(), area.height(), screen.devicePixelRatio())
                    for screen in QGuiApplication.screens() for area in (screen.geometry(),)]

        def _pick_skin(self) -> None:
            menu = self.skin_menu()
            menu.addSeparator()
            leave = menu.addAction("Bye")
            chosen = menu.exec(QCursor.pos()) if hasattr(menu, "exec") else menu.exec_(QCursor.pos())
            if chosen is leave:
                self.do("quit")
            elif chosen is not None:
                self.set_skin(chosen.data())

    return Companion
