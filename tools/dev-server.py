"""
Servidor local para ver o site enquanto se desenvolve.

Igual ao `python -m http.server`, mas manda o navegador NUNCA guardar cache:
cada página, CSS, JS e imagem vem sempre do disco, então as mudanças aparecem
com um F5 normal, em todas as páginas.

Uso (na pasta do projeto):
    python tools/dev-server.py          -> http://localhost:8000
    python tools/dev-server.py 8080     -> outra porta
Para parar: Ctrl + C
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # pasta do projeto


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


if __name__ == "__main__":
    print(f"Site em http://localhost:{PORT}  (sem cache; Ctrl + C para parar)")
    with http.server.ThreadingHTTPServer(("", PORT), NoCacheHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
