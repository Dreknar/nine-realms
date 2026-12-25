"""Render every preview page to images/<name>_<theme>.png and the logos to PNG.

Needs Google Chrome and Playwright: pip install playwright
Usage: python3 scripts/render_images.py
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
THEMES = ("dark", "light")
PAGE_WIDTH = 960
SCALE_FACTOR = 2
LOGO_NAMES = ("logo", "logo_round")
LOGO_SIZE = 1024


def render_previews():
    image_directory = ROOT / "images"
    image_directory.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(
            viewport={"width": PAGE_WIDTH, "height": 200}, device_scale_factor=SCALE_FACTOR
        )
        for preview in sorted((ROOT / "previews").glob("*.html")):
            for theme in THEMES:
                page.goto(preview.as_uri(), wait_until="load")
                page.evaluate("theme => { document.documentElement.dataset.theme = theme; }", theme)
                page.evaluate("() => document.fonts.ready")
                target = image_directory / f"{preview.stem}_{theme}.png"
                page.locator("body").screenshot(path=target)
                print("wrote", target.relative_to(ROOT))
        logo_page = browser.new_page(viewport={"width": LOGO_SIZE, "height": LOGO_SIZE})
        for logo_name in LOGO_NAMES:
            logo_uri = (image_directory / f"{logo_name}.svg").as_uri()
            logo_page.goto(logo_uri)
            target = image_directory / f"{logo_name}.png"
            logo_page.screenshot(path=target, omit_background=True)
            print("wrote", target.relative_to(ROOT))
        browser.close()


if __name__ == "__main__":
    render_previews()
