"""接收算圖頁送來的 webp，寫進 rims/。只聽本機，按 Ctrl+C 結束。"""
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import re

OUT = Path(__file__).resolve().parent.parent / 'rims'
OUT.mkdir(exist_ok=True)


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        name = self.path[1:]
        body = self.rfile.read(int(self.headers['Content-Length']))
        ok = re.fullmatch(r'[a-z0-9-]+\.webp', name) and body[:4] == b'RIFF'
        if ok:
            (OUT / name).write_bytes(body)
        self.send_response(200 if ok else 400)
        self.end_headers()


HTTPServer(('127.0.0.1', 8767), Handler).serve_forever()
