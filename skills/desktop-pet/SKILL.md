---
name: desktop-pet
description: Puts a living pixel-art pet in any app -- the latex cat Amir Latex, drawn and animated as a puppet, with dozens of acts (sawing, hammering, carving, surfing, guitar...) and 14 costumes to switch between (carpenter, astronaut, clown, chef, technician, scientist, pirate, wizard...). It stands on the app's own buttons and fields, walks, jumps between them, chases the cursor, can be picked up and thrown, sleeps, watches the user type, and shows the app's moods. One line in Qt (PySide6/PyQt6/PySide2/PyQt5), Tkinter, GTK 3, and any web page, Electron or Tauri; a companion program beside apps in any other language (C++, C#, Java, Rust, Go, Swift...); and a verified core to port. Use this whenever someone wants a pet, mascot, companion, buddy, critter or "something cute that walks around" in their app, site or GUI, wants to add, change or dress the cat, asks for new pet animations or costumes, or asks to add the companion from OFIR to another app -- on Linux, Windows or macOS -- even if they don't say "desktop pet".
---

# Desktop pet

A small pixel creature that lives on an app's window. **Latex V2** (`amir`) is the main one: a
finely drawn cat in a latex suit who is never still, loves woodwork, and changes into costumes.
**Latex OG** (`cat`) is the original, simpler drawing. Every costume is a skin of its own.

Getting him in should take one command and one line. The rest of this file is making him feel
at home, and proving that he works.

## 1. Put him in

```bash
python <skill>/scripts/install_pet.py /path/to/app                 # says what it would do
python <skill>/scripts/install_pet.py /path/to/app --write         # does it; --skin chef to dress him
```

It finds the toolkit, copies the files (the app gains no dependency) and adds the line that
starts him. Read the dry run first: an app can import two toolkits, and `--toolkit tk` settles
it. When it is not certain where the line goes it says so and changes no code: open the files
it names, find where the main window is shown, and add the line there yourself.

| App | What it comes down to |
| --- | --- |
| Python with Qt, Tk/customtkinter or GTK 3 | `from desktop_pet import attach` then `pet = attach(window)` after the window is shown |
| Web page, Electron, Tauri, any webview | `<script src="desktop-pet.js"></script>` before `</body>` |
| A web app with a bundler | the same script in `public/`, or `import { attachPet } from "./pet-dom.js"` |
| Anything else: C++, C#, Java, Rust, Go, Flutter... | the companion: `python -m desktop_pet --pid <pid> --listen`, started by the app |
| No app at all | `python -m desktop_pet` -- he lives on the desktop |

- `attach()` never raises. If he cannot start, or the user sets `DESKTOP_PET=0`, the app gets a
  stand-in on which every call does nothing. No need to guard it.
- `attach()` with no window finds the app's open one. Pass the window when there are several.
- The **companion** is a small program beside the app, not inside it. It needs
  `pip install PySide6`, and a system that lets a window place itself: Windows, macOS, X11. It
  finds the app's window by itself on Windows and X11; elsewhere the app tells it with a
  `window` line. `references/toolkits.md` shows how to start and talk to it from each language.
- To have him inside the window of a toolkit with no adapter, port the core: the recipe for that
  toolkit is in `references/toolkits.md`, the method in `references/porting.md`. That is hours of
  work against minutes for the companion, so offer the companion first and say what it lacks: he
  walks on the window, not on its buttons, unless the app sends `perch` lines.

## 2. Wire the app's moods (this is what makes him feel native)

Find two to four real events in the app -- where it already shows a message, finishes a job or
reports an error:

| App event | Python (`pet = attach(...)`) | Web (`window.desktopPet`) | Companion, a line |
| --- | --- | --- | --- |
| saved, built, sent, passed | `pet.pet.cheer()` | `desktopPet.core.cheer()` | `cheer` |
| an error | `pet.pet.feel("angry", 5)` | `desktopPet.core.feel("angry", 5)` | `angry 5` |
| a loss rather than a fault | `pet.pet.feel("sad", 5)` | `desktopPet.core.feel("sad", 5)` | `sad 5` |
| a long job starts / ends | `pet.pet.thinking = True` / `False` | `desktopPet.core.thinking = true` / `false` | `think on` / `think off` |
| something to say | `pet.pet.tell("Saved!")` | `desktopPet.core.tell("Saved!")` | `say Saved!` |

Don't wire every event; a pet that reacts to everything is noise.

## 3. Let people dress him

A right-click on him opens his wardrobe in every adapter. The web script remembers the choice;
in Python pass `on_skin=save_it` and start him with `skin=saved`. From code: `pet.set_skin("astronaut")`,
or `desktopPet.setSkin("astronaut")`. Each costume has acts it does more often than the others.

`amir` (Latex V2), `cat` (Latex OG), and him dressed as `carpenter`, `astronaut`, `clown`,
`chef`, `technician`, `scientist`, `pirate`, `wizard`, `cowboy`, `knight`, `king`, `santa`,
`detective`, `hero`.

If the app has a settings page, a checkbox and a list of skins belong there.

## 4. Tune where he stands

Buttons, inputs, lists, progress bars, labels and similar are perches; anything too close to the
top for his head is skipped. Pass `perches=` (widget classes, Tk class names, a CSS selector, or a
predicate) when the app needs something else, such as leaving out a full-window editor:

```python
from desktop_pet.tk import DEFAULT_PERCHES
pet = attach(root, perches=DEFAULT_PERCHES - {"Text"})                            # Tk: class names
from desktop_pet.qt import DEFAULT_PERCHES
pet = attach(win, perches=lambda w: isinstance(w, DEFAULT_PERCHES) and w is not editor)   # Qt, GTK
```

```html
<script src="desktop-pet.js" data-perches="button,.card" data-skin="chef"></script>
```

## 5. Prove it works

Run the app and look. A screenshot is the evidence, not a guess:

- Qt: `QT_QPA_PLATFORM=offscreen` and `window.grab().save("pet.png")` after a few seconds.
- Tk, GTK or the companion on Linux without a display: under `xvfb-run -a`, with
  ImageMagick's `import -window root pet.png`.
- Web: open the page (Playwright if headless) and screenshot.

Check and report three things: he landed on a real widget (`pet.pet.ledge.key` is that widget), a
click beside him still reaches the app, and a press on him picks him up. If the app has a UI test
suite, add a test for the first two; `references/core-api.md` ends with how.

He must not steal focus, change the layout, or block clicks anywhere but on his own body. The
adapters are built that way; keep it so if you edit them.

## Drawing: new acts, props and costumes

Read `references/drawing.md` first: how he is drawn, what makes a small sprite read, and the steps
for an act, a prop or a costume. The short of it: edit `assets/python/desktop_pet/amir/`, look at
it with `scripts/preview_skin.py` (film strips and GIFs, no app needed), then run
`scripts/rig_to_js.py`, `scripts/make_trace.py` and `scripts/bundle_js.py`, which bring the
JavaScript, the reference trace and the one-file script up to date. Never edit the generated
JavaScript by hand.

## How it works

Every frame the adapter calls `pet.step(dt, ledges, cursor, bounds)`, then draws `frame(pet)` (rows
of palette letters), `act_view(pet)` and `pet.particles`, and turns presses on his body into
`grab()`, `drag_to()` and `throw()`. That is the whole contract; `references/core-api.md` has it in
full. The core has no dependencies, and the Python and JavaScript ones are proved to behave the
same, step for step, by `assets/reference_trace.json`.

Optional skits for a themed app come as act packs: `attach(window, acts="gnss")` turns on the ones
from OFIR (satellite fix, jamming, spoofing, 1PPS, cesium, holdover).
