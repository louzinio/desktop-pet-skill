#!/usr/bin/env python3
"""Puts the pet in an app: copies the files it needs and adds the one line that starts it.

    python install_pet.py /path/to/app                  # say what it would do, and change nothing
    python install_pet.py /path/to/app --write          # do it
    python install_pet.py /path/to/app --write --skin chef

Qt, Tk and GTK 3 in Python, and any web page (Electron, Tauri, WordPress themes...), get him
inside their window. Anything else gets the companion: a small program of its own that the app
starts and talks to, whatever language it is written in. When the place for the line is not
certain, it says what to add and where to look instead of guessing."""

from __future__ import annotations

import argparse
import ast
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parent / "assets"
sys.path.insert(0, str(HERE))

from detect_toolkit import SKIP_DIRS, scan  # noqa: E402

PYTHON = {"qt-python": "qt.py", "tk": "tk.py", "gtk3-python": "gtk.py"}
WEB = ("electron", "tauri", "web")
SHARED = ("__init__.py", "core.py")
STARTS = {
    "qt-python": re.compile(r"\.exec_?$"),
    "tk": re.compile(r"(^|\.)mainloop$"),
    "gtk3-python": re.compile(r"^Gtk\.main$"),
}


class Plan:
    """What will be copied and changed, said first and done after."""

    def __init__(self, root: Path) -> None:
        self.root = root
        self.copies: list[tuple[Path, Path]] = []
        self.edits: list[tuple[Path, str, int, str]] = []
        self.notes: list[str] = []

    def say(self) -> None:
        for _source, target in self.copies:
            print(f"copy  {target.relative_to(self.root)}")
        for path, _text, line, added in self.edits:
            print(f"add   {path.relative_to(self.root)}:{line}   {added.strip()}")
        for note in self.notes:
            print(note)

    def do(self) -> None:
        for source, target in self.copies:
            if source.is_dir():
                shutil.copytree(source, target, dirs_exist_ok=True, ignore=shutil.ignore_patterns("__pycache__"))
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, target)
        for path, text, _line, _added in self.edits:
            with path.open("w", encoding="utf-8", newline="") as out:
                out.write(text)


def read(path: Path) -> str:
    """With the line endings it has: an edit must not change the rest of the file."""
    with path.open(encoding="utf-8", newline="") as file:
        return file.read()


def python_line(path: Path, toolkit: str, skin: str | None) -> tuple[str, int, str] | None:
    """The file with the pet started right before the app's event loop, if there is just one."""
    text = read(path)
    try:
        tree = ast.parse(text)
    except SyntaxError:
        return None
    found = []
    for node in ast.walk(tree):
        for part in ("body", "orelse", "finalbody"):
            block = getattr(node, part, None)
            for statement in block if isinstance(block, list) else []:
                if hasattr(statement, "body"):
                    continue  # its own statements are looked at one by one
                for call in ast.walk(statement):
                    if isinstance(call, ast.Call) and STARTS[toolkit].search(ast.unparse(call.func)):
                        found.append((statement, call))
    if len(found) != 1:
        return None
    statement, call = found[0]
    lines = text.splitlines(keepends=True)
    row = statement.lineno - 1
    indent = lines[row][: len(lines[row]) - len(lines[row].lstrip())]
    if len(indent.expandtabs(1)) != statement.col_offset:
        return None  # something else is on that line
    window = ""
    if toolkit == "tk" and isinstance(call.func, ast.Attribute):
        owner = ast.unparse(call.func.value)
        window = "" if owner in ("tk", "tkinter", "Tk", "ctk", "customtkinter") else owner
    options = [window] if window else []
    options += [f'skin="{skin}"'] if skin else []
    end = "\r\n" if lines[row].endswith("\r\n") else "\n"
    package = "." if (path.parent / "__init__.py").exists() else ""
    added = f"{indent}from {package}desktop_pet import attach{end}{indent}attach({', '.join(options)}){end}"
    changed = "".join([*lines[:row], added, *lines[row:]])
    ast.parse(changed)
    return changed, row + 1, f"attach({', '.join(options)})"


def plan_python(plan: Plan, toolkit: str, windows: list[str], skin: str | None) -> None:
    for name in windows:
        path = plan.root / name
        if path.suffix != ".py" or "desktop_pet" in path.parts:
            continue
        if "desktop_pet" in read(path):
            plan.notes.append(f"{name} already has the pet.")
            return
        line = python_line(path, toolkit, skin)
        if line is not None:
            plan.edits.append((path, *line))
            home = path.parent / "desktop_pet"
            break
    else:
        home = plan.root / "desktop_pet"
        plan.notes.append(
            "Where the app starts is not certain. Once its main window is shown, add:\n"
            f"    from desktop_pet import attach\n    attach(window{f', skin={skin!r}' if skin else ''})\n"
            + "".join(f"  look in {name}\n" for name in windows[:5]))
    package = ASSETS / "python" / "desktop_pet"
    plan.copies += [(package / name, home / name) for name in (*SHARED, PYTHON[toolkit])]
    plan.copies.append((package / "amir", home / "amir"))
    plan.copies.append((HERE.parent / "LICENSE", home / "LICENSE"))


def pages(root: Path) -> list[Path]:
    """The app's own whole pages, the likeliest first."""
    found = [path for path in sorted(root.rglob("*.html"))
             if not any(part in SKIP_DIRS or part.startswith(".") for part in path.relative_to(root).parts)
             and "</body>" in read_or_nothing(path)]
    return sorted(found, key=lambda path: (path.name != "index.html", len(path.parts), str(path)))


def read_or_nothing(path: Path) -> str:
    try:
        return read(path)
    except (OSError, UnicodeDecodeError):
        return ""


def plan_web(plan: Plan, skin: str | None) -> None:
    script = ASSETS / "js" / "desktop-pet.js"
    public = next((folder for folder in (plan.root / "public", plan.root / "static") if folder.is_dir()), None)
    dress = f' data-skin="{skin}"' if skin else ""
    found = pages(plan.root)
    if not found:
        plan.copies.append((script, (public or plan.root) / script.name))
        plan.notes.append("No whole page (</body>) found: the framework makes it. In its layout or template, add\n"
                          f'    <script src="/desktop-pet.js"{dress}></script>')
        return
    page = found[0]
    text = read(page)
    if "desktop-pet.js" in text:
        plan.notes.append(f"{page.relative_to(plan.root)} already has the pet.")
        return
    # With a public folder (Vite, CRA...) what is in it is served from the top.
    served = public if public is not None and public not in page.parents else None
    target = (served or page.parent) / script.name
    source = "/desktop-pet.js" if served else "desktop-pet.js"
    at = text.rindex("</body>")
    start = text.rfind("\n", 0, at) + 1
    before = text[start:at]
    end = "\r\n" if "\r\n" in text else "\n"
    added = f'<script src="{source}"{dress}></script>'
    if before.strip():
        changed = text[:at] + added + text[at:]
    else:
        changed = text[:start] + before + "  " + added + end + text[start:]
    plan.copies.append((script, target))
    plan.edits.append((page, changed, text.count("\n", 0, at) + 1, added))
    if len(found) > 1:
        plan.notes.append(f"{len(found) - 1} more page(s), such as {found[1].relative_to(plan.root)}: "
                          "add the same line to any that should have him.")


def plan_companion(plan: Plan, toolkit: str | None, skin: str | None) -> None:
    package = ASSETS / "python" / "desktop_pet"
    home = plan.root / "desktop_pet"
    plan.copies += [(package / name, home / name)
                    for name in (*SHARED, "qt.py", "companion.py", "outside.py", "__main__.py", "amir")]
    plan.copies.append((HERE.parent / "LICENSE", home / "LICENSE"))
    what = f"{toolkit} has" if toolkit else "This app has"
    plan.notes.append(
        f"{what} no ready pet for inside its window, so he runs beside it, as a program:\n"
        "    pip install PySide6\n"
        f"    python -m desktop_pet --pid <the app's process id> --listen{f' --skin {skin}' if skin else ''}\n"
        "Start that from the app, in the folder that holds desktop_pet/, and write lines to its\n"
        'standard input: "cheer", "angry 4", "say Saved!". How in each language, and how to put\n'
        "him inside the window instead: references/toolkits.md.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("root", type=Path)
    parser.add_argument("--write", action="store_true", help="make the changes; without it, only say them")
    parser.add_argument("--skin", help="amir (the default), cat, or a costume: chef, astronaut...")
    parser.add_argument("--toolkit", help="if the one it finds is not the one that makes the window")
    parser.add_argument("--companion", action="store_true", help="beside the app, not inside its window")
    args = parser.parse_args()
    root = args.root.resolve()
    if not root.is_dir():
        print(f"{args.root} is not a folder", file=sys.stderr)
        return 2
    if args.skin:
        sys.path.insert(0, str(ASSETS / "python"))
        from desktop_pet.core import SKINS

        if args.skin not in SKINS:
            print(f"no skin {args.skin!r}; there are: {', '.join(SKINS)}", file=sys.stderr)
            return 2
    seen = {entry["toolkit"]: entry for entry in scan(root)["toolkits"]}
    ready = [name for name in seen if name in PYTHON or name in WEB]
    toolkit = args.toolkit or (ready or list(seen) or ["web" if pages(root) else None])[0]
    print(f"{toolkit or 'no toolkit found'}  ({', '.join(seen) or 'nothing recognised'})")
    plan = Plan(root)
    if args.companion or (toolkit not in PYTHON and toolkit not in WEB):
        plan_companion(plan, toolkit, args.skin)
    elif toolkit in PYTHON:
        plan_python(plan, toolkit, seen.get(toolkit, {}).get("main_window_candidates", []), args.skin)
    else:
        plan_web(plan, args.skin)
    plan.say()
    if not plan.copies and not plan.edits:
        return 0
    if not args.write:
        print("\nNothing was changed. Again with --write to do it.")
        return 0
    plan.do()
    print("\nDone. Run the app: he drops in from the top of the window. DESKTOP_PET=0 keeps him out."
          if toolkit in PYTHON and not args.companion else "\nDone.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
