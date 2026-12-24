"""Kiểm tra bản web cũ bằng hồ sơ mới. Chỉ đọc trạng thái game qua trình duyệt."""
import os
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(browser, url, width, height):
    touch = width < 1000
    page = browser.new_page(viewport={"width": width, "height": height},
                            has_touch=touch, is_mobile=touch)
    page.set_default_timeout(20000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    page.on("requestfailed", lambda request: errors.append(request.url))

    def press(action):
        button = page.locator(f'button[data-action="{action}"]:visible').first
        button.tap() if touch else button.click()

    def verify(expected):
        state = page.evaluate("[p.stage, p.done, p.gold, p.gems, p.xp, p.element, p.zone, page]")
        if state != expected:
            raise AssertionError(f"{width}×{height} cần {expected}, nhận {state}")

    page.goto(url)
    verify([0, 0, 1250, 20, 0, None, 0, ""])
    for menu in ("bag", "player"):
        press(menu)
        content = page.locator("#panel .content")
        content.wait_for()
        if content.evaluate("el => el.scrollWidth > el.clientWidth || document.body.scrollWidth > innerWidth"):
            raise AssertionError(f"{width}×{height} tràn ngang ở {menu}")
        press("close")
    for action in ("quest", "route", "select-7", "accept"):
        press(action)
    page.wait_for_function('page === "reward"')
    reward = [1, 5, 1250, 20, 0, 7, 0, "reward"]
    verify(reward)
    page.reload()
    verify(reward)
    press("claim")
    press("close")
    for _ in range(2):
        page.reload()
        verify([2, 0, 1370, 22, 55, 7, 1, ""])
    if errors:
        raise AssertionError(errors)
    page.close()
    print(f"PASS {width}×{height} · Thủy, 5/5, nhận thưởng một lần, mở Rừng Trúc")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1] / "ban-thu"
    handler = partial(Handler, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            exe = os.getenv("CHROMIUM_PATH") or shutil.which("chromium")
            browser = pw.chromium.launch(executable_path=exe, args=["--mute-audio"])
            for w, h in [(1366, 768), (844, 390), (390, 844)]:
                check(browser, f"http://127.0.0.1:{server.server_port}/", w, h)
            browser.close()
        finally:
            server.shutdown()
