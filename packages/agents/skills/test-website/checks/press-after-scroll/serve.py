# Serves this folder on two free ports, so the card frame comes from another site and runs as its own process.
import http.server, os, socket, socketserver, threading

os.chdir(os.path.dirname(os.path.abspath(__file__)))


def free_port():
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
    s.close()
    return port


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


page, card = free_port(), free_port()
servers = [socketserver.ThreadingTCPServer(("127.0.0.1", port), Quiet) for port in (page, card)]
print(page, card, flush=True)
threading.Thread(target=servers[1].serve_forever, daemon=True).start()
servers[0].serve_forever()
