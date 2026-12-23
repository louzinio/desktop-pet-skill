# Animated Amir Latex Implementation Plan

> **For agentic workers:** implement task-by-task with superpowers:executing-plans.

**Goal:** Add the finely drawn, fully animated Amir Latex as skin `amir`, next to the untouched
original (`cat`), on all four adapters.

**Architecture:** `amir.py` / `pet-amir.js` hold a `Rig` (state, stepped by the core) that composes
rows of palette letters from drawn parts and joints. The core gains per-skin cell size, per-skin
acts and errands (walk to the edge, then act). Adapters draw merged runs from shared helpers.

**Tech Stack:** dependency-free Python 3.10+ and ES modules.

**Spec:** `docs/superpowers/specs/2026-12-23-animated-amir-design.md`

## Global Constraints
- The `clawd` and `cat` scenarios of `reference_trace.json` keep byte-identical states.
- The core and rig import nothing outside the standard library; the rig never touches `pet.rng`.
- Cells are whole pixels: no fractional scaling for a skin with a rig.

## Review Focus
- Changing skin mid-act -> no exception, the act ends or plays on.
- The ledge vanishing during `hang` or `mug` -> it falls, it is not left floating.
- `mug` / `hang` with no free edge or no room below -> `perform` returns False.
- `feel()` or `grab()` in the middle of `hang` -> it leaves from where it is, not teleported.
- Any frame -> no stray pixels: every drawn part is connected to the body.

### Task 1: The rig and its art (`desktop_pet/amir.py`, `tests/test_amir.py`)
- Produces `Rig()`, `Rig.step(dt, pet)`, `Rig.rows -> list[str]`, `PALETTE`, `COLUMNS`, `ROWS`, `ACTS`.
- Tests: every mood and act yields ROWS x COLUMNS known letters; one connected component
  (ignoring sparkle letters); walking frames differ over a cycle; asleep is lower than standing.

### Task 2: The core (`core.py`)
- `Skin.pixel`, `Skin.rig`, `Skin.acts`, `Skin.size`; `cells(pet, x, feet) -> (left, top, across, down)`;
  `runs(rows) -> [(row, column, length, letter)]`; errands; acts `mug`, `hang`, `polish`; `AMIR` skin.
- Tests: the trace for `clawd` and `cat` still passes unchanged; the Review Focus lines above.

### Task 3: Adapters (`qt.py`, `tk.py`, `gtk.py`, `pet-dom.js`)
- Draw through `cells` and `runs`; Tk merges tiles. Measure Tk's frame time with the new skin.

### Task 4: JavaScript port (`pet-amir.js`, `pet-core.js`) and a third trace scenario.

### Task 5: `scripts/preview_skin.py`, `references/drawing.md`, SKILL.md, README, examples, CI.
