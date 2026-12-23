# desktop-pet-skill

**A Claude skill that puts a living pixel cat in any app.**

![Him sawing, hammering, planing, building, skating, playing guitar, surfing and juggling](docs/acts.gif)

He stands on the app's own buttons and fields, walks along them, jumps from one to another, stalks
and rides the cursor, can be picked up and thrown, falls asleep when you stop moving the mouse,
watches you type -- and shows the app's moods: thinking while a job runs, cheering when it succeeds,
fuming at an error. Left alone he is never still, and he has dozens of things to do, most of them with
wood.

![Eight of his costumes, each doing its own act](docs/costumes.gif)

Fourteen costumes, all over the cat suit: right-click him to change.

To play with all of it, open [`examples/web/playground.html`](examples/web/playground.html) in a browser.

![Everyone in the wardrobe](docs/skins.png)

**Latex V2** is the main one. **Latex OG**, second above, is the original from
[OFIR](https://github.com/louzinio/ofir-project), an atomic clock test bench, kept pixel for pixel.

## Install

As a Claude Code plugin:

```
/plugin marketplace add louzinio/desktop-pet-skill
/plugin install desktop-pet@desktop-pet-skill
```

Or copy `skills/desktop-pet/` into `~/.claude/skills/` (for you) or `.claude/skills/` in a
project (for everyone working on it).

Then, in the app's repository:

> add the desktop pet to this app

> put the cat from the desktop-pet skill in our GTK app, and make it angry when a sync fails

Claude finds the toolkit and the main window, copies him in, adds the line that starts him, wires a
few of the app's own events to his feelings, and runs the app to show you it working.

## Or by hand

One command does the copying and adds the line:

```bash
python skills/desktop-pet/scripts/install_pet.py /path/to/app          # what it would do
python skills/desktop-pet/scripts/install_pet.py /path/to/app --write  # do it
```

What it adds is this much:

```python
from desktop_pet import attach      # Qt, Tk or GTK 3
pet = attach(window, skin="chef")
pet.pet.cheer()
```

```html
<script src="desktop-pet.js" data-skin="chef"></script>   <!-- any web page, Electron, Tauri -->
```

```bash
python -m desktop_pet --pid 4242 --listen   # beside an app in any other language; needs PySide6
```

`DESKTOP_PET=0` keeps him out of a Python app, and if he cannot start the app never notices.

## Where it runs

| App | How | Tested here |
| --- | --- | --- |
| Qt from Python -- PySide6, PyQt6, PySide2, PyQt5 | inside the window | lands on a button, clicks beside him reach the app, a press picks him up |
| Tkinter, ttk, customtkinter | inside the window | on X11, plus IDLE below |
| GTK 3 from Python | inside the window | on X11 with real mouse clicks |
| Web pages, Electron, Tauri | inside the page | in Chromium, from a server and from a file |
| Anything else: C++, C#, Java, Rust, Go, Flutter... | the companion, beside the window | on X11; the Windows part has not been run on Windows yet |
| The same, inside the window | a port, with a recipe per toolkit | the port is checked against the reference trace |

The Python parts need Python 3.10 or newer; the web one, any current browser. Inside a window he works
the same on X11, Wayland, Windows and macOS, because nothing has to place a window of its own.

![IDLE, Python's own editor, with him in it: standing in the shell, hiding in a box while code runs, furious at a SyntaxError](docs/idle.png)

<sub>IDLE, Python's own Tk editor, after the skill: he hides in a box while code runs and rages at a
`SyntaxError`. The whole change is [`examples/idle/pyshell.patch`](examples/idle/pyshell.patch).</sub>

| Qt | Tk | GTK 3 | Web |
| --- | --- | --- | --- |
| ![](docs/qt.png) | ![](docs/tk.png) | ![](docs/gtk.png) | ![](docs/web.png) |

## How it is built

```
skills/desktop-pet/
  SKILL.md                      what Claude follows
  references/                   the core's API, how to draw him, recipes per toolkit, how to port
  assets/python/desktop_pet/    core.py and amir/ (no dependencies) + qt.py, tk.py, gtk.py, companion.py
  assets/js/desktop-pet.js      the whole pet in one script
  assets/js/                    the same as modules: pet-core.js, pet-dom.js, amir/
  assets/reference_trace.json   scripted worlds with the expected state after every step
  scripts/install_pet.py        puts him in an app
  scripts/preview_skin.py       film strips and GIFs of any act in any costume
  scripts/rig_to_js.py          writes the JavaScript puppet from the Python one
  scripts/bundle_js.py          writes the one-file script
  scripts/make_trace.py         builds the trace, or checks a (vendored) core against it
  scripts/check_js_core.mjs     replays the trace through the JavaScript core
```

All the behaviour -- walking, jumping, pouncing, riding the cursor, sleeping, feelings,
the optional skits -- is one core with no dependencies. An adapter only tells it where the
ledges, the cursor and the window edges are, ~60 times a second, and draws what it returns.

The JavaScript core is a port of the Python one -- the puppet in it is generated -- and both
reproduce the same reference trace step for step: same seed, same world, same pet. That trace is also how a
port to C++, Rust, Java or anything else proves it behaves exactly like the original.

## Tests

```bash
pytest tests/test_core.py tests/test_amir.py          # the core, the trace, the puppet and his wardrobe
pytest tests/test_scripts.py tests/test_companion.py  # the installer, the generators, the companion
node --test tests/js/trace.test.mjs                   # the JavaScript core, same trace
QT_QPA_PLATFORM=offscreen pytest tests/test_qt.py     # DESKTOP_PET_QT=PyQt6 / PyQt5 for the others
xvfb-run -a python3 -m pytest tests/test_tk.py tests/test_gtk.py
pytest tests/test_web.py                              # needs playwright and chromium
```

## Credits

Made by Yonatan Louzon for OFIR, turned into a skill with Claude.

MIT licensed -- see `LICENSE`.
