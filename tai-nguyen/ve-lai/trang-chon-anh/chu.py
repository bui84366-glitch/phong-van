"""Máy chủ nhỏ chỉ chạy trong máy này. Đọc ảnh từ kho, ghi lựa chọn vào lua-chon.json."""
import http.server, json, os, pathlib, sys
KHO = pathlib.Path(sys.argv[1]).resolve(); RA = pathlib.Path(__file__).resolve().parent; CONG = 8737
class X(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a): super().__init__(*a, directory=str(RA))
    def nha(s): return s.headers.get('Host') in (f'127.0.0.1:{CONG}', f'localhost:{CONG}')
    def translate_path(s, p):
        if p.startswith('/kho/'):
            q = pathlib.Path(super().translate_path(p[4:])).relative_to(RA); t = (KHO / q).resolve()
            return str(t if t.is_relative_to(KHO) and t.suffix.lower() in ('.png', '.jpg', '.gif', '.svg') else RA / 'khong-co')
        return super().translate_path(p)
    def do_GET(s): super().do_GET() if s.nha() else s.send_error(403)
    def do_POST(s):
        n = int(s.headers.get('Content-Length', 0))
        if not s.nha() or s.path not in ('/luu', '/luu2') or n > 2_000_000 or s.headers.get('Content-Type') != 'application/json': return s.send_error(403)
        d = json.loads(s.rfile.read(n)); ten = 'lua-chon' if s.path == '/luu' else 'tra-loi'; t = RA / f'{ten}.tmp'
        t.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8'); os.replace(t, RA / f'{ten}.json')
        s.send_response(204); s.end_headers()
    def end_headers(s): s.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', CONG), X).serve_forever()
