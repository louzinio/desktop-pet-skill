import os
import time

import pytest

tk = pytest.importorskip("tkinter")
if not os.environ.get("DISPLAY"):
    pytest.skip("Tk needs a display (run under xvfb-run)", allow_module_level=True)

from desktop_pet.core import Mood, Mulberry32  # noqa: E402
from desktop_pet.tk import TkPet  # noqa: E402


def _pump(root, seconds):
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        root.update()
        time.sleep(0.005)


@pytest.fixture
def window():
    root = tk.Tk()
    root.geometry("600x500+0+0")
    button = tk.Button(root, text="Save")
    button.place(x=200, y=300, width=200, height=40)
    root.update()
    yield root, button
    root.destroy()


def _landed(root, pet, seconds=4.0):
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        root.update()
        if pet.pet.ledge is not None and pet.pet.mood in (Mood.LAND, Mood.IDLE, Mood.WALK):
            return True
        time.sleep(0.005)
    return False


def test_the_pet_lands_on_the_button_under_it(window):
    root, button = window
    pet = TkPet(root)
    pet.pet.rng = Mulberry32(4)
    pet.start()
    assert _landed(root, pet)
    assert pet.pet.ledge.key is button
    assert pet.pet.y == 300.0
    pet.pet.mood, pet.pet.timer = Mood.IDLE, 60.0
    _pump(root, 1.0)
    assert pet.pet.ledge is not None and pet.pet.ledge.key is button, "it must stay on the button"
    pet.stop()


def test_the_pet_is_drawn_as_tiles_over_the_window(window):
    root, _ = window
    pet = TkPet(root, skin="cat")
    pet.pet.rng = Mulberry32(4)
    pet.start()
    assert _landed(root, pet)
    _pump(root, 0.1)
    shown = [tile for tile in pet._pool if tile.winfo_ismapped()]
    assert 10 < len(shown) < 80
    left = min(tile.winfo_x() for tile in shown)
    right = max(tile.winfo_x() + tile.winfo_width() for tile in shown)
    assert abs((left + right) / 2 - pet.pet.x) <= 3
    pet.stop()
    _pump(root, 0.05)
    assert not any(tile.winfo_ismapped() for tile in pet._pool)


def test_a_press_on_the_pet_picks_it_up_and_a_drag_throws_it(window):
    root, _ = window
    pet = TkPet(root)
    pet.pet.rng = Mulberry32(4)
    pet.start()
    assert _landed(root, pet)
    pet.pet.mood, pet.pet.timer = Mood.IDLE, 60.0
    _pump(root, 0.05)
    tile = next(tile for tile in pet._pool if tile.winfo_ismapped())
    x, y = tile.winfo_rootx() + 1, tile.winfo_rooty() + 1
    pet._press(type("E", (), {"x_root": x, "y_root": y})())
    assert pet.pet.mood is Mood.HELD
    pet._move(type("E", (), {"x_root": x + 60, "y_root": y - 80})())
    time.sleep(0.02)
    pet._move(type("E", (), {"x_root": x + 120, "y_root": y - 160})())
    pet._release(None)
    assert pet.pet.mood is Mood.AIR and pet.pet.vx > 0 and pet.pet.vy < 0
    pet.stop()


def test_the_saw_and_what_it_says_are_drawn(window):
    root, _ = window
    pet = TkPet(root, skin="cat")
    pet.pet.rng = Mulberry32(4)
    pet.start()
    assert _landed(root, pet)
    pet.pet.mood, pet.pet.timer = Mood.IDLE, 60.0
    assert pet.pet.perform("saw")
    _pump(root, 1.5)
    shown = [tile for tile in pet._pool if tile.winfo_ismapped()]
    assert any(tile.cget("background").upper() == "#C8925A" for tile in shown)  # the plank
    for _ in range(5):
        pet.pet.poke()
    _pump(root, 0.1)
    assert pet._bubble is not None and pet._bubble.winfo_ismapped()
    assert pet._bubble.cget("text") == pet.pet.skin.fed_up
    pet.stop()


def test_one_line_and_every_costume_draws(window):
    import desktop_pet

    root, _ = window
    pet = desktop_pet.attach(root)
    assert isinstance(pet, TkPet) and pet.pet.skin.key == "amir"
    pet.pet.rng = Mulberry32(4)
    assert _landed(root, pet)
    assert pet.skin_menu().entrycget(0, "label").endswith("Latex V2")
    for key in ("astronaut", "wizard", "cat", "amir"):
        pet._chose(key)
        _pump(root, 0.15)
        assert pet.pet.skin.key == key and any(tile.winfo_ismapped() for tile in pet._pool)
    pet.stop()
