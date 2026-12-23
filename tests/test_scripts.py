"""What someone runs to get him into an app, and what keeps the copies the same."""

import re
import struct
import subprocess
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parent.parent / "skills" / "desktop-pet" / "scripts"
TK = '''import tkinter as tk


def main():
    root = tk.Tk()
    root.mainloop()


if __name__ == "__main__":
    main()
'''


def run(name, *args):
    done = subprocess.run([sys.executable, "-B", SCRIPTS / name, *map(str, args)], capture_output=True, text=True, encoding="utf-8")
    assert done.returncode == 0, done.stdout + done.stderr
    return done.stdout


@pytest.mark.parametrize("name", ["rig_to_js.py", "bundle_js.py"])
def test_the_javascript_made_from_other_files_is_up_to_date(name):
    assert run(name, "--check").strip() == "up to date"


def test_nothing_changes_until_told_to_write(tmp_path):
    (tmp_path / "app.py").write_text(TK, encoding="utf-8")
    said = run("install_pet.py", tmp_path)
    assert "app.py:6" in said and "Nothing was changed" in said
    assert [path.name for path in tmp_path.iterdir()] == ["app.py"] and (tmp_path / "app.py").read_text(encoding="utf-8") == TK


def test_a_tk_app_gets_one_line_before_its_loop(tmp_path):
    (tmp_path / "app.py").write_text(TK, encoding="utf-8")
    run("install_pet.py", tmp_path, "--write", "--skin", "chef")
    text = (tmp_path / "app.py").read_text(encoding="utf-8")
    added = '    from desktop_pet import attach\n    attach(root, skin="chef")\n'
    assert text == TK.replace("    root.mainloop()", added + "    root.mainloop()")
    assert (tmp_path / "desktop_pet" / "tk.py").exists() and not (tmp_path / "desktop_pet" / "qt.py").exists()
    subprocess.run([sys.executable, "-B", "-c", "import desktop_pet; desktop_pet.Pet(0, 0)"], cwd=tmp_path, check=True)
    assert "already has the pet" in run("install_pet.py", tmp_path, "--write")
    assert (tmp_path / "app.py").read_text(encoding="utf-8") == text


def test_a_qt_app_in_a_package_imports_it_from_there(tmp_path):
    (tmp_path / "app").mkdir()
    (tmp_path / "app" / "__init__.py").touch()
    main = tmp_path / "app" / "main.py"
    main.write_text("import sys\nfrom PySide6.QtWidgets import QApplication, QMainWindow\n\napp = QApplication([])\n"
                    "win = QMainWindow()\nwin.show()\nsys.exit(app.exec())\n", encoding="utf-8")
    run("install_pet.py", tmp_path, "--write")
    assert "win.show()\nfrom .desktop_pet import attach\nattach()\nsys.exit(app.exec())\n" in main.read_text(encoding="utf-8")


def test_when_the_place_is_not_certain_it_does_not_guess(tmp_path):
    twice = TK.replace("    root.mainloop()", "    if root:\n        root.mainloop()\n    root.mainloop()")
    (tmp_path / "app.py").write_text(twice, encoding="utf-8")
    assert "not certain" in run("install_pet.py", tmp_path, "--write")
    assert (tmp_path / "app.py").read_text(encoding="utf-8") == twice


def test_a_page_gets_one_script_and_keeps_its_line_endings(tmp_path):
    page = tmp_path / "index.html"
    page.write_bytes(b"<!doctype html>\r\n<body>\r\n  <button>Hi</button>\r\n</body>\r\n")
    run("install_pet.py", tmp_path, "--write")
    assert page.read_bytes() == (b"<!doctype html>\r\n<body>\r\n  <button>Hi</button>\r\n"
                                 b'  <script src="desktop-pet.js"></script>\r\n</body>\r\n')
    assert (tmp_path / "desktop-pet.js").exists()


def test_a_site_with_a_public_folder_serves_it_from_the_top(tmp_path):
    (tmp_path / "public").mkdir()
    (tmp_path / "index.html").write_text("<html><body><div id=root></div></body></html>", encoding="utf-8")
    run("install_pet.py", tmp_path, "--write")
    assert '<script src="/desktop-pet.js"></script></body>' in (tmp_path / "index.html").read_text(encoding="utf-8")
    assert (tmp_path / "public" / "desktop-pet.js").exists()


def test_anything_else_gets_the_companion(tmp_path):
    (tmp_path / "main.rs").write_text("use eframe::egui;\n", encoding="utf-8")
    said = run("install_pet.py", tmp_path, "--write", "--skin", "pirate")
    assert "--listen --skin pirate" in said
    listed = subprocess.run([sys.executable, "-B", "-m", "desktop_pet", "--list"], cwd=tmp_path, capture_output=True, text=True, check=True)
    assert "astronaut" in listed.stdout and "pancake" in listed.stdout


def test_the_preview_draws_a_picture_and_a_film(tmp_path):
    run("preview_skin.py", "--skin", "amir", "--act", "saw", "--out", tmp_path / "a.png", "--zoom", "1")
    data = (tmp_path / "a.png").read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n" and struct.unpack(">II", data[16:24]) == (960, 300)
    run("preview_skin.py", "--skin", "chef", "--act", "pancake", "--out", tmp_path / "a.gif", "--seconds", "1")
    data = (tmp_path / "a.gif").read_bytes()
    assert data[:6] == b"GIF89a" and data[-1:] == b";" and len(re.findall(rb"!\xf9\x04", data)) == 10


def test_the_preview_finds_nothing_wrong_with_the_two_of_him():
    assert run("preview_skin.py", "--skin", "amir,cat", "--check").strip() == "nothing wrong"
