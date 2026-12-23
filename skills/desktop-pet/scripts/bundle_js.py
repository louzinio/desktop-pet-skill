#!/usr/bin/env python3
"""Writes assets/js/desktop-pet.js: the web pet as one plain script, for pages with no modules.

    python scripts/bundle_js.py            # rewrite it
    python scripts/bundle_js.py --check    # exit 1 if it is out of date"""

import re
import sys
from pathlib import Path

JS = Path(__file__).resolve().parent.parent / "assets" / "js"
MODULES = ("amir/helpers", "amir/props", "amir/costumes", "amir/stage", "amir/acts", "amir/stunts", "amir/rig",
           "pet-core", "pet-dom")
HEAD = """\
// Desktop pet: the whole pet in one file. Put it at the end of any page:
//
//   <script src="desktop-pet.js"></script>
//   <script src="desktop-pet.js" data-skin="chef" data-perches="button,.card"></script>
//
// and he is there: window.desktopPet.core.cheer(). Also data-acts="gnss", data-dark="true",
// data-forget (not to remember the costume the user picked), and data-manual: then nothing
// starts until the page calls DesktopPet.attachPet({ skin: "chef" }).
// github.com/louzinio/desktop-pet-skill, MIT. Generated from pet-dom.js, pet-core.js and amir/
// by scripts/bundle_js.py: edit those.
"""
TAIL = """\
window.DesktopPet = { ...pet_dom, ...pet_core };
const { dataset = {} } = document.currentScript ?? {};
if (!("manual" in dataset) && !window.desktopPet) {
  const start = () => {
    window.desktopPet = pet_dom.attachPet({
      skin: dataset.skin, perches: dataset.perches, acts: dataset.acts,
      dark: dataset.dark === undefined ? undefined : dataset.dark !== "false", remember: !("forget" in dataset),
    });
  };
  if (document.body && document.readyState !== "loading") start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
}
"""


def variable(path: str) -> str:
    return path.split("/")[-1].replace("-", "_").replace(".js", "")


def wrapped(name: str) -> str:
    text = (JS / f"{name}.js").read_text(encoding="utf-8")
    text = re.sub(r"^import \{([^}]*)\} from \"([^\"]+)\";$",
                  lambda m: f"const {{ {' '.join(m[1].split()).replace(' as ', ': ').rstrip(',')} }} = {variable(m[2])};",
                  text, flags=re.MULTILINE)
    names = []
    for match in re.finditer(r"^export (?:const|function|class) (\w+|\[[^\]]*\])", text, re.MULTILINE):
        names += re.findall(r"\w+", match[1])
    text = re.sub(r"^export (?=const|function|class)", "", text, flags=re.MULTILINE)
    if re.search(r"^(import|export)\b", text, re.MULTILINE):
        raise SystemExit(f"{name}.js: an import or export this script does not know")
    return f"const {variable(name)} = (() => {{\n{text.rstrip()}\nreturn {{ {', '.join(names)} }};\n}})();\n"


def main() -> int:
    text = HEAD + "(() => {\n\"use strict\";\n" + "".join(map(wrapped, MODULES)) + TAIL + "})();\n"
    path = JS / "desktop-pet.js"
    if path.exists() and path.read_text(encoding="utf-8") == text:
        print("up to date")
        return 0
    if "--check" in sys.argv:
        print("out of date: run scripts/bundle_js.py")
        return 1
    path.write_text(text, encoding="utf-8", newline="\n")
    print(f"wrote {path.name} ({len(text) // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
