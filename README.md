<p align="center">
  <img src="docs/hero.gif" width="800" alt="The cat on a shelf: hammering as a carpenter, floating as an astronaut, playing guitar, flipping pancakes as a chef and casting a spell as a wizard">
</p>

<h1 align="center">desktop-pet-skill</h1>

<p align="center"><b>A living pixel cat for any app. One line to add him.</b></p>

<p align="center">
  <a href="https://github.com/louzinio/desktop-pet-skill/actions/workflows/tests.yml"><img src="https://github.com/louzinio/desktop-pet-skill/actions/workflows/tests.yml/badge.svg?branch=main" alt="Tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-3e7a46" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/python-3.10%2B-2c4c9c" alt="Python 3.10 or newer">
  <img src="https://img.shields.io/badge/dependencies-none-c48a4e" alt="No dependencies">
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#the-wardrobe">Wardrobe</a> ·
  <a href="#what-he-does">What he does</a> ·
  <a href="#where-it-runs">Where it runs</a> ·
  <a href="#make-your-own">Make your own</a>
</p>

He stands on your app's own buttons and fields, walks along them and jumps between them. He chases
the cursor, falls asleep when you leave, and can be picked up and thrown. He cheers when a job
succeeds and fumes at an error. Left alone, he is never still.

## Install

**With Claude.** Add the skill in Claude Code:

```
/plugin marketplace add louzinio/desktop-pet-skill
/plugin install desktop-pet@desktop-pet-skill
```

Then, in your app's repository, just ask:

> add the desktop pet to this app, dressed as a chef, and make him angry when a sync fails

Claude finds the main window, puts him in, connects him to your app's events, and shows him running.

**By hand.** One command copies the files and adds the line. Without `--write` it only says what it
would do:

```bash
python skills/desktop-pet/scripts/install_pet.py /path/to/app
python skills/desktop-pet/scripts/install_pet.py /path/to/app --write
```

What it adds is this much. In Qt, Tk or GTK 3:

```python
from desktop_pet import attach
pet = attach(window, skin="chef")
pet.pet.cheer()
```

In any web page, Electron or Tauri:

```html
<script src="desktop-pet.js" data-skin="chef"></script>
```

Beside an app in any other language, which starts him and talks to him (needs PySide6):

```bash
python -m desktop_pet --pid 4242 --listen
```

If he cannot start, a Python app never notices, and `DESKTOP_PET=0` keeps him out of it.

## The wardrobe

Right-click him to change. Every costume goes on over the cat suit, and has acts it does more than the others.

<table>
  <tr>
    <td align="center"><img src="docs/wardrobe/amir.gif" width="160" alt="Latex V2"><br><b>Latex V2</b><br><code>amir</code></td>
    <td align="center"><img src="docs/wardrobe/cat.gif" width="160" alt="Latex OG"><br><b>Latex OG</b><br><code>cat</code></td>
    <td align="center"><img src="docs/wardrobe/carpenter.gif" width="160" alt="Carpenter"><br><b>Carpenter</b><br><code>carpenter</code></td>
    <td align="center"><img src="docs/wardrobe/astronaut.gif" width="160" alt="Astronaut"><br><b>Astronaut</b><br><code>astronaut</code></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/wardrobe/clown.gif" width="160" alt="Clown"><br><b>Clown</b><br><code>clown</code></td>
    <td align="center"><img src="docs/wardrobe/chef.gif" width="160" alt="Chef"><br><b>Chef</b><br><code>chef</code></td>
    <td align="center"><img src="docs/wardrobe/technician.gif" width="160" alt="Technician"><br><b>Technician</b><br><code>technician</code></td>
    <td align="center"><img src="docs/wardrobe/scientist.gif" width="160" alt="Scientist"><br><b>Scientist</b><br><code>scientist</code></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/wardrobe/pirate.gif" width="160" alt="Pirate"><br><b>Pirate</b><br><code>pirate</code></td>
    <td align="center"><img src="docs/wardrobe/wizard.gif" width="160" alt="Wizard"><br><b>Wizard</b><br><code>wizard</code></td>
    <td align="center"><img src="docs/wardrobe/cowboy.gif" width="160" alt="Cowboy"><br><b>Cowboy</b><br><code>cowboy</code></td>
    <td align="center"><img src="docs/wardrobe/knight.gif" width="160" alt="Knight"><br><b>Knight</b><br><code>knight</code></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/wardrobe/king.gif" width="160" alt="King"><br><b>King</b><br><code>king</code></td>
    <td align="center"><img src="docs/wardrobe/santa.gif" width="160" alt="Santa"><br><b>Santa</b><br><code>santa</code></td>
    <td align="center"><img src="docs/wardrobe/detective.gif" width="160" alt="Detective"><br><b>Detective</b><br><code>detective</code></td>
    <td align="center"><img src="docs/wardrobe/hero.gif" width="160" alt="Superhero"><br><b>Superhero</b><br><code>hero</code></td>
  </tr>
</table>

## What he does

![Sawing, hammering, planing, building a birdhouse, skating, playing guitar, surfing and juggling](docs/acts.gif)

He loves wood: he saws, hammers, planes, carves, measures, drills, chops trees and builds birdhouses.
He also skates, surfs, plays guitar, lifts weights, hides in a box, pushes mugs off edges and hangs
from them. Click him five times fast and he tells you off.

To try everything, download the repository and open
[`examples/web/playground.html`](examples/web/playground.html) in a browser.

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

## Make your own

A new act, prop or costume is written once, in Python, and works everywhere.
[`references/drawing.md`](skills/desktop-pet/references/drawing.md) explains how he is drawn, and one
command shows the result without running an app:

```bash
python skills/desktop-pet/scripts/preview_skin.py --skin chef --act pancake --out pancake.gif
```

<details>
<summary><b>How it is built</b></summary>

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

</details>

<details>
<summary><b>Tests</b></summary>

```bash
pytest tests/test_core.py tests/test_amir.py          # the core, the trace, the puppet and his wardrobe
pytest tests/test_scripts.py tests/test_companion.py  # the installer, the generators, the companion
node --test tests/js/trace.test.mjs                   # the JavaScript core, same trace
QT_QPA_PLATFORM=offscreen pytest tests/test_qt.py     # DESKTOP_PET_QT=PyQt6 / PyQt5 for the others
xvfb-run -a python3 -m pytest tests/test_tk.py tests/test_gtk.py
pytest tests/test_web.py                              # needs playwright and chromium
```

</details>

## Credits

Made by Yonatan Louzon, with Claude. He began as the companion in
[OFIR](https://github.com/louzinio/ofir-project), an atomic clock test bench; Latex OG is that first
cat, kept pixel for pixel.

MIT licensed -- see `LICENSE`.
