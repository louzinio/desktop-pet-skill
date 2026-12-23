"""Where another program's window is, for the companion: Windows and X11, by plain system calls.

Elsewhere `window_rect` finds nothing, and the companion walks along the bottom of the screen
- or on what the app tells it, with "window" and "perch"."""

from __future__ import annotations

import ctypes
import ctypes.util
import os
import sys

Rect = tuple[float, float, float, float]


def running(pid: int) -> bool:
    if sys.platform == "win32":
        kernel = ctypes.windll.kernel32
        kernel.OpenProcess.restype = ctypes.c_void_p
        handle = kernel.OpenProcess(0x00100000, False, pid)  # SYNCHRONIZE
        if not handle:
            return False
        over = kernel.WaitForSingleObject(ctypes.c_void_p(handle), 0) == 0
        kernel.CloseHandle(ctypes.c_void_p(handle))
        return not over
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    return True


def window_rect(title: str | None, pid: int | None, screens: list) -> Rect | None:
    """Left, top, width and height of the front window with this in its title, or of this
    program - None if there is none to be seen."""
    try:
        if sys.platform == "win32":
            found = _on_windows(title, pid)
        elif os.environ.get("DISPLAY") and sys.platform != "darwin":
            found = _on_x11(title, pid)
        else:
            return None
    except (OSError, AttributeError):
        return None
    return None if found is None else in_points(found, screens)


def in_points(rect: Rect, screens: list) -> Rect:
    """From the screen's real pixels to Qt's, on the screen the window's middle is on."""
    x, y, width, height = rect
    for left, top, across, down, scale in screens:
        inside = left <= x + width / 2 < left + across * scale and top <= y + height / 2 < top + down * scale
        if inside:
            return left + (x - left) / scale, top + (y - top) / scale, width / scale, height / scale
    return rect


def _on_windows(title: str | None, pid: int | None) -> Rect | None:
    from ctypes import wintypes

    user, dwm = ctypes.windll.user32, ctypes.windll.dwmapi
    found: list[Rect] = []

    @ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    def look(window, _extra) -> bool:
        if not user.IsWindowVisible(window) or user.IsIconic(window):
            return True
        owner = wintypes.DWORD()
        user.GetWindowThreadProcessId(window, ctypes.byref(owner))
        name = ctypes.create_unicode_buffer(user.GetWindowTextLengthW(window) + 1)
        user.GetWindowTextW(window, name, len(name))
        if owner.value == os.getpid() or not name.value or not _wanted(name.value, owner.value, title, pid):
            return True
        rect = wintypes.RECT()  # as drawn, without the invisible border Windows adds
        if dwm.DwmGetWindowAttribute(window, 9, ctypes.byref(rect), ctypes.sizeof(rect)) != 0:
            user.GetWindowRect(window, ctypes.byref(rect))
        found.append((float(rect.left), float(rect.top), float(rect.right - rect.left), float(rect.bottom - rect.top)))
        return False

    user.EnumWindows(look, 0)
    return found[0] if found else None


def _wanted(name: str, owner: int, title: str | None, pid: int | None) -> bool:
    return (pid is None or owner == pid) and (title is None or title.lower() in name.lower())


_x11 = None


def _on_x11(title: str | None, pid: int | None) -> Rect | None:
    global _x11
    if _x11 is None:
        _x11 = _X11()
    windows = _x11.numbers(_x11.root, "_NET_CLIENT_LIST_STACKING") or _x11.numbers(_x11.root, "_NET_CLIENT_LIST")
    for window in reversed(windows or _x11.children(_x11.root)):
        owner = (_x11.numbers(window, "_NET_WM_PID") or [0])[0]
        name = _x11.text(window, "_NET_WM_NAME") or _x11.text(window, "WM_NAME")
        if owner != os.getpid() and name and _wanted(name, owner, title, pid):
            rect = _x11.rect(window)
            if rect is not None:
                return rect
    return None


class _Attributes(ctypes.Structure):
    _fields_ = [
        ("x", ctypes.c_int), ("y", ctypes.c_int), ("width", ctypes.c_int), ("height", ctypes.c_int),
        ("border_width", ctypes.c_int), ("depth", ctypes.c_int), ("visual", ctypes.c_void_p), ("root", ctypes.c_ulong),
        ("window_class", ctypes.c_int), ("bit_gravity", ctypes.c_int), ("win_gravity", ctypes.c_int),
        ("backing_store", ctypes.c_int), ("backing_planes", ctypes.c_ulong), ("backing_pixel", ctypes.c_ulong),
        ("save_under", ctypes.c_int), ("colormap", ctypes.c_ulong), ("map_installed", ctypes.c_int),
        ("map_state", ctypes.c_int), ("all_event_masks", ctypes.c_long), ("your_event_mask", ctypes.c_long),
        ("do_not_propagate_mask", ctypes.c_long), ("override_redirect", ctypes.c_int), ("screen", ctypes.c_void_p),
    ]


class _X11:
    def __init__(self) -> None:
        self.lib = lib = ctypes.CDLL(ctypes.util.find_library("X11") or "libX11.so.6")
        lib.XOpenDisplay.restype = ctypes.c_void_p
        lib.XDefaultRootWindow.restype = lib.XInternAtom.restype = ctypes.c_ulong
        self.display = ctypes.c_void_p(lib.XOpenDisplay(None))
        if not self.display:
            raise OSError("no X display")
        self.root = lib.XDefaultRootWindow(self.display)
        # A window can close while we ask about it; by default that would end the program.
        handler = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.c_void_p, ctypes.c_void_p)
        self.shrug = handler(lambda _display, _error: 0)
        lib.XSetErrorHandler(self.shrug)

    def _property(self, window: int, name: str) -> tuple[int, int, ctypes.c_void_p] | None:
        atom = self.lib.XInternAtom(self.display, name.encode(), False)
        kind, form, count, left = ctypes.c_ulong(), ctypes.c_int(), ctypes.c_ulong(), ctypes.c_ulong()
        data = ctypes.c_void_p()
        failed = self.lib.XGetWindowProperty(
            self.display, ctypes.c_ulong(window), ctypes.c_ulong(atom), ctypes.c_long(0), ctypes.c_long(4096), False,
            ctypes.c_ulong(0), ctypes.byref(kind), ctypes.byref(form), ctypes.byref(count), ctypes.byref(left),
            ctypes.byref(data))
        if failed or not data:
            return None
        return form.value, count.value, data

    def numbers(self, window: int, name: str) -> list[int]:
        found = self._property(window, name)
        if found is None:
            return []
        form, count, data = found
        out = list(ctypes.cast(data, ctypes.POINTER(ctypes.c_ulong))[:count]) if form == 32 else []
        self.lib.XFree(data)
        return out

    def text(self, window: int, name: str) -> str:
        found = self._property(window, name)
        if found is None:
            return ""
        form, count, data = found
        out = ctypes.string_at(data, count).decode("utf-8", "replace") if form == 8 else ""
        self.lib.XFree(data)
        return out

    def children(self, window: int) -> list[int]:
        root, parent, count = ctypes.c_ulong(), ctypes.c_ulong(), ctypes.c_uint()
        items = ctypes.POINTER(ctypes.c_ulong)()
        self.lib.XQueryTree(self.display, ctypes.c_ulong(window), ctypes.byref(root), ctypes.byref(parent),
                            ctypes.byref(items), ctypes.byref(count))
        out = list(items[:count.value]) if items else []
        if items:
            self.lib.XFree(items)
        return out

    def rect(self, window: int) -> Rect | None:
        seen = _Attributes()
        if not self.lib.XGetWindowAttributes(self.display, ctypes.c_ulong(window), ctypes.byref(seen)) or seen.map_state != 2:
            return None  # gone, or not on the screen
        x, y, child = ctypes.c_int(), ctypes.c_int(), ctypes.c_ulong()
        self.lib.XTranslateCoordinates(self.display, ctypes.c_ulong(window), ctypes.c_ulong(self.root), 0, 0,
                                       ctypes.byref(x), ctypes.byref(y), ctypes.byref(child))
        # The frame the window manager draws round it: he stands on the title bar.
        left, right, top, bottom = (self.numbers(window, "_NET_FRAME_EXTENTS") or [0, 0, 0, 0])[:4]
        return (float(x.value - left), float(y.value - top), float(seen.width + left + right), float(seen.height + top + bottom))
