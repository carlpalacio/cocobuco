# Local preview server with caching turned off, so swapped photos show immediately.
#
#   python3 dev-server.py           only this Mac          http://localhost:4173
#   python3 dev-server.py --share   anyone on the same Wi-Fi  http://<this Mac's IP>:4173
import http.server, os, socket, sys

SHARE = '--share' in sys.argv
PORT = 4173
# never hand these out to other devices
PRIVATE = ('/.', '/assets/photos/originals', '/dev-server.py', '/optimize-images.sh', '/README.md')

class NoCache(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        if any(path.startswith(p) for p in PRIVATE):
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

def lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('192.168.0.1', 1))   # no data is sent; just picks the Wi-Fi interface
        return s.getsockname()[0]
    except OSError:
        return 'this-mac-ip'
    finally:
        s.close()

os.chdir(os.path.dirname(os.path.abspath(__file__)))
host = '0.0.0.0' if SHARE else '127.0.0.1'
print(f'Cocobuco preview: http://localhost:{PORT}', flush=True)
if SHARE:
    print(f'On the same Wi-Fi:  http://{lan_ip()}:{PORT}', flush=True)
http.server.ThreadingHTTPServer((host, PORT), NoCache).serve_forever()
