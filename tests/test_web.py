import functools
import http.server
import os
import threading
from pathlib import Path

import pytest

playwright = pytest.importorskip("playwright.sync_api")

ROOT = Path(__file__).resolve().parent.parent


@pytest.fixture(scope="module")
def server():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    yield f"http://127.0.0.1:{httpd.server_address[1]}"
    httpd.shutdown()


@pytest.fixture
def page(server):
    with playwright.sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        page = browser.new_page(viewport={"width": 800, "height": 520})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(f"{server}/examples/web/index.html?seed=4")
        yield page
        assert errors == []
        browser.close()


def _landed_on(page, selector):
    page.wait_for_function(
        f"window.pet && window.pet.core.ledge && window.pet.core.ledge.key === document.querySelector('{selector}')"
        " && ['land', 'idle', 'walk'].includes(window.pet.core.mood)",
        timeout=5000,
    )


def test_the_pet_lands_on_the_button_under_it(page):
    _landed_on(page, "#save")
    assert page.evaluate("window.pet.core.y") == 300


def test_clicks_beside_the_pet_still_reach_the_page(page):
    _landed_on(page, "#save")
    page.click("#elsewhere")
    assert page.evaluate("window.clicks") == ["elsewhere"]


def test_a_press_on_the_pet_picks_it_up_and_a_drag_throws_it(page):
    _landed_on(page, "#save")
    page.evaluate("window.pet.core.mood = 'idle'; window.pet.core.timer = 60")
    box = page.locator("[data-desktop-pet=body]").bounding_box()
    x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    page.mouse.move(x, y)
    page.mouse.down()
    assert page.evaluate("window.pet.core.mood") == "held"
    page.mouse.move(x + 60, y - 60, steps=3)
    page.mouse.move(x + 160, y - 160, steps=3)
    page.mouse.up()
    assert page.evaluate("window.pet.core.mood") == "air"
    assert page.evaluate("window.clicks") == [], "the press on the pet must not click the button under it"


def test_the_pet_is_drawn(page):
    _landed_on(page, "#save")
    painted = page.evaluate("""() => {
        const canvas = document.querySelector('[data-desktop-pet=sprite]');
        const data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
        let count = 0;
        for (let i = 3; i < data.length; i += 4) if (data[i] > 0) count++;
        return count;
    }""")
    assert painted > 500


def test_clicked_five_times_fast_it_says_its_line(page):
    _landed_on(page, "#save")
    for _ in range(5):
        box = page.locator("[data-desktop-pet=body]").bounding_box()
        page.mouse.click(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    assert page.evaluate("window.pet.core.speech") == page.evaluate("window.pet.core.skin.fedUp")
    assert page.evaluate("window.clicks") == []


def test_a_right_click_on_him_opens_his_wardrobe(page):
    _landed_on(page, "#save")
    page.evaluate("window.pet.core.mood = 'idle'; window.pet.core.timer = 60")
    box = page.locator("[data-desktop-pet=body]").bounding_box()
    page.mouse.click(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2, button="right")
    page.click("[data-desktop-pet=menu] [data-desktop-pet=astronaut]")
    assert page.evaluate("window.pet.core.skin.key") == "astronaut"
    assert page.locator("[data-desktop-pet=menu]").count() == 0
    assert page.evaluate("window.clicks") == []


def test_one_script_tag_on_a_plain_file_is_enough(tmp_path):
    """No server, no modules, no build: a page opened from the disk."""
    script = ROOT / "skills" / "desktop-pet" / "assets" / "js" / "desktop-pet.js"
    (tmp_path / "desktop-pet.js").write_bytes(script.read_bytes())
    (tmp_path / "index.html").write_text(
        '<!doctype html><body><button style="position:absolute;left:200px;top:300px;width:200px">Save</button>'
        '<script src="desktop-pet.js" data-skin="chef"></script></body>', encoding="utf-8")
    with playwright.sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        page = browser.new_page(viewport={"width": 600, "height": 500})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((tmp_path / "index.html").as_uri())
        page.wait_for_function("window.desktopPet?.core.ledge")
        assert page.evaluate("desktopPet.core.skin.key") == "chef"
        page.evaluate("desktopPet.core.feel('angry', 2); desktopPet.core.tell('Hi')")
        assert page.evaluate("typeof DesktopPet.attachPet") == "function"
        assert errors == []
        browser.close()
