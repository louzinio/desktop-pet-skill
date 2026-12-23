"""A pixel pet that lives on an app's windows.

    import desktop_pet
    pet = desktop_pet.attach(window)      # a Qt, Tk or GTK 3 window; just attach() finds it
    pet.pet.cheer()                       # he can feel things

For an app in anything else, `python -m desktop_pet` runs him as a program of his own: see
companion.py. The core has no dependencies; each toolkit has its own adapter module (qt, tk,
gtk), imported only for the app that uses it."""

import importlib
import logging
import os
import sys

from .core import (
    ACT_PACKS,
    AMIR,
    CAT,
    COSTUMES,
    GNSS_ACTS,
    SKINS,
    Bounds,
    Ledge,
    Mood,
    Mulberry32,
    Pet,
    frame,
    skin_named,
)

__all__ = [
    "ACT_PACKS", "AMIR", "CAT", "COSTUMES", "GNSS_ACTS", "SKINS", "Bounds", "Ledge", "Mood", "Mulberry32", "Pet",
    "attach", "frame", "skin_named",
]

_QT = ("PySide6", "PyQt6", "PySide2", "PyQt5")
_attached: list = []


class Nobody:
    """What `attach` gives when there is no pet: whatever the app asks of it, nothing happens."""

    def __getattr__(self, name: str) -> "Nobody":
        if name.startswith("__"):
            raise AttributeError(name)
        return self

    def __call__(self, *_args, **_options) -> "Nobody":
        return self

    def __bool__(self) -> bool:
        return False


def attach(window=None, **options):
    """Puts the pet in `window` - or in the app's open window, if none is given - and starts it.

    The options are the adapter's: skin="chef", perches=..., acts=.... Never raises: if the pet
    cannot start, or DESKTOP_PET=0 is set, the app gets a stand-in that does nothing."""
    if os.environ.get("DESKTOP_PET", "").lower() in ("0", "off", "no", "false"):
        return Nobody()
    try:
        toolkit = _toolkit_of(window)
        window = window if window is not None else _open_window(toolkit)
        adapter = importlib.import_module(f".{toolkit}", __name__)
        pet = getattr(adapter, {"qt": "WindowPet", "tk": "TkPet", "gtk": "GtkPet"}[toolkit])(window, **options)
        pet.start()
    except Exception:
        logging.getLogger(__name__).exception("the pet could not start")
        return Nobody()
    _attached.append(pet)
    return pet


def _toolkit_of(window) -> str:
    if window is not None:
        homes = [kind.__module__ for kind in type(window).__mro__]
        for toolkit, names in (("qt", _QT), ("tk", ("tkinter",)), ("gtk", ("gi.repository.Gtk",))):
            if any(home == name or home.startswith(name + ".") for home in homes for name in names):
                if toolkit == "qt":  # the app's own binding, if it has several installed
                    os.environ.setdefault("DESKTOP_PET_QT", next(home.split(".")[0] for home in homes if home.startswith(_QT)))
                return toolkit
        raise TypeError(f"{type(window).__name__} is not a Qt, Tk or GTK 3 window")
    loaded = next((name for name in _QT if f"{name}.QtWidgets" in sys.modules), None)
    if loaded:
        os.environ.setdefault("DESKTOP_PET_QT", loaded)
        return "qt"
    if "gi.repository.Gtk" in sys.modules:
        return "gtk"
    if "tkinter" in sys.modules:
        return "tk"
    raise RuntimeError("no Qt, Tk or GTK 3 in this app")


def _open_window(toolkit: str):
    if toolkit == "tk":
        return sys.modules["tkinter"]._get_default_root("find the window")
    if toolkit == "qt":
        widgets = sys.modules[os.environ["DESKTOP_PET_QT"] + ".QtWidgets"].QApplication.topLevelWidgets()
    else:
        widgets = sys.modules["gi.repository.Gtk"].Window.list_toplevels()
    shown = [widget for widget in widgets if (widget.isVisible() if toolkit == "qt" else widget.get_visible())]
    if not shown:
        raise RuntimeError("no window is open yet: attach the pet after showing it, or pass the window")
    if toolkit == "qt":
        return max(shown, key=lambda widget: widget.width() * widget.height())
    return max(shown, key=lambda widget: widget.get_size()[0] * widget.get_size()[1])
