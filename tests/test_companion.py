"""The pet as a program of its own, told what to do by the app."""

import os
import subprocess
import sys
from pathlib import Path

import pytest

from desktop_pet.companion import obey
from desktop_pet.core import Bounds, Ledge, Mood, Mulberry32, Pet
from desktop_pet.outside import in_points, running

FLOOR = Ledge(0.0, 1000.0, 700.0)
PYTHON = Path(__file__).resolve().parent.parent / "skills" / "desktop-pet" / "assets" / "python"


@pytest.fixture
def pet():
    pet = Pet(500.0, 700.0, rng=Mulberry32(1))
    pet.ledge, pet.mood, pet.timer = FLOOR, Mood.IDLE, 99.0
    pet.step(1 / 60, [FLOOR], (-5000.0, -5000.0), Bounds(0.0, 0.0, 1000.0, 700.0))
    return pet


def test_a_line_makes_him_feel_act_and_speak(pet):
    assert obey(pet, "angry 4\n") and pet.emotion == "angry"
    assert obey(pet, "think on") and pet.thinking and obey(pet, "think off") and not pet.thinking
    assert obey(pet, "say Saved, all of it!") and pet.speech == "Saved, all of it!"


def test_an_act_by_name(pet):
    assert obey(pet, "act saw") and pet.act == "saw"


@pytest.mark.parametrize("line", ["dance the night away", "happy soon", ""])
def test_nonsense_is_refused_and_harmless(pet, line):
    assert not obey(pet, line)


def test_a_window_on_a_scaled_screen_is_where_qt_sees_it():
    screens = [(0, 0, 1280, 720, 1.5), (1920, 0, 1920, 1080, 1.0)]
    assert in_points((300.0, 150.0, 900.0, 600.0), screens) == (200.0, 100.0, 600.0, 400.0)
    assert in_points((2000.0, 100.0, 800.0, 600.0), screens) == (2000.0, 100.0, 800.0, 600.0)


def test_it_knows_when_the_app_is_gone():
    app = subprocess.Popen([sys.executable, "-c", ""])
    app.wait()
    assert running(os.getpid()) and not running(app.pid)


def test_it_runs_listens_and_leaves_with_the_pipe():
    pytest.importorskip("desktop_pet.qt", exc_type=ImportError)
    told = "window 100 300 500 200\nperch save 150 400 120\nskin chef\nact wave\nfly me to the moon\nperch save off\n"
    done = subprocess.run([sys.executable, "-B", "-m", "desktop_pet", "--listen"], input=told, text=True, timeout=30,
                          capture_output=True, cwd=PYTHON, env={**os.environ, "QT_QPA_PLATFORM": "offscreen"})
    assert done.returncode == 0
    assert done.stderr.count("not a command") == 1 and "fly me" in done.stderr
