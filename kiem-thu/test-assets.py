"""Kiểm tra biểu tượng, đối thủ và âm thanh của bản chơi đơn trong Chromium."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright


GAME = Path(__file__).resolve().parents[1] / "ban-thu"
ICONS = """
coin gem bag scroll stats shop map pin sword star fire bolt dash potion vest boots
headband wind water earth clone wood sound mute fullscreen exitfull settings close
up right auto chat
""".split()


def check_icons(page):
    page.evaluate("""async names => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 32;
        const g = canvas.getContext('2d', {willReadFrequently: true});
        const seen = new Map();
        for (const name of names) {
            const img = new Image();
            img.src = pixelIcon(name);
            if (!img.src.startsWith('data:image/png;')) throw Error('Thiếu PNG ' + name);
            await img.decode();
            if (img.naturalWidth !== 32 || img.naturalHeight !== 32)
                throw Error('Sai kích thước ' + name);
            g.clearRect(0, 0, 32, 32);
            g.drawImage(img, 0, 0);
            const pixels = g.getImageData(0, 0, 32, 32).data;
            if (!pixels.some((x, i) => i % 4 === 3 && x)) throw Error('Trống ' + name);
            const key = canvas.toDataURL();
            if (seen.has(key)) throw Error(name + ' trùng ' + seen.get(key));
            seen.set(key, name);
        }
    }""", ICONS)
    print(f"PASS ICON — {len(ICONS)} biểu tượng PNG 32×32 khác nhau")


def check_enemies(page):
    count, minimum = page.evaluate("""() => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 200;
        const g = canvas.getContext('2d', {willReadFrequently: true});
        const counts = [];
        for (const kind of ['dummy', 'boar', 'bandit', 'tengu', 'wolf', 'oni', 'wraith']) {
            for (const action of ['idle', 'move', 'attack', 'hurt', 'dead']) {
                const fps = action === 'idle' ? 8 : 14;
                for (let i = 0; i < 8; i++) {
                    g.clearRect(0, 0, 200, 200);
                    drawEnemy(g, kind, 100, 130, 55, 1, (i + 0.1) / fps, action);
                    const data = g.getImageData(0, 0, 200, 200).data;
                    let visible = 0;
                    for (let j = 3; j < data.length; j += 4) if (data[j]) visible++;
                    if (visible < 500) throw Error([kind, action, i, visible].join(' '));
                    counts.push(visible);
                }
            }
        }
        return [counts.length, Math.min(...counts)];
    }""")
    print(f"PASS ENEMY — {count} lượt vẽ, ít nhất {minimum} điểm ảnh hiện rõ")


# Đo ở một nhánh song song với đầu ra, giữ nguyên kết nối phát của game.
AUDIO_PROBE = """
const connect = AudioNode.prototype.connect;
AudioNode.prototype.connect = function (target, ...args) {
    const result = connect.call(this, target, ...args);
    if (target === this.context.destination) {
        window.probe = this.context.createAnalyser();
        connect.call(this, window.probe);
    }
    return result;
};
"""


def check_audio(page):
    def signal():
        # Chờ hơn một cửa sổ mẫu để loại tín hiệu cũ sau khi tiếp tục.
        page.wait_for_function("window.probe?.context.state === 'running'")
        start = page.evaluate("probe.context.currentTime")
        page.wait_for_function("""start => {
            const {currentTime, sampleRate} = probe.context;
            if (currentTime - start <= probe.fftSize / sampleRate) return false;
            const samples = new Float32Array(probe.fftSize);
            probe.getFloatTimeDomainData(samples);
            return samples.some(x => Math.abs(x) > 0.001);
        }""", arg=start)

    def visibility(hidden):
        page.evaluate("""hidden => {
            Object.defineProperty(document, 'hidden', {configurable: true, value: hidden});
            document.dispatchEvent(new Event('visibilitychange'));
        }""", hidden)

    sound = page.locator("#sound")
    page.wait_for_selector('#sound[title="Bật âm thanh"]')
    sound.click()
    signal()
    visibility(True)
    page.wait_for_function("probe.context.state === 'suspended'")
    visibility(False)
    signal()
    page.reload()
    page.wait_for_selector('#sound[title="Tắt âm thanh"]')
    page.keyboard.press("Shift")  # Thao tác thật để mở âm thanh sau khi tải lại.
    signal()
    sound.click()
    page.wait_for_function("probe.context.state === 'suspended'")
    page.reload()
    page.wait_for_selector('#sound[title="Bật âm thanh"]')
    if page.evaluate("window.probe?.context.state === 'running'"):
        raise RuntimeError("Âm thanh chạy lại sau khi tắt")
    print("PASS AUDIO — có tín hiệu, ẩn/hiện trang, tải lại khi bật và khi tắt")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    handler = partial(QuietHandler, directory=str(GAME))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = pw.chromium.launch(executable_path=which("chromium"))
            print("Chromium", browser.version)
            page = browser.new_page(viewport={"width": 1366, "height": 768})
            page.set_default_timeout(10000)
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("requestfailed", lambda req: errors.append(req.url))
            page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
            page.add_init_script(AUDIO_PROBE)
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            check_icons(page)
            check_enemies(page)
            check_audio(page)
            if errors:
                raise RuntimeError(errors)
            browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
