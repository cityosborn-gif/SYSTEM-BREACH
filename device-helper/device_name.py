
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import socket

ALLOWED_ORIGIN = "https://cityosborn-gif.github.io"
HOST = "127.0.0.1"
PORT = 8765


class DeviceHandler(BaseHTTPRequestHandler):

    def send_json(self, status, data):
        body = json.dumps(data).encode("utf-8")

        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Vary", "Origin")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        if self.headers.get("Origin") != ALLOWED_ORIGIN:
            self.send_error(403, "Origin not allowed")
            return

        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Vary", "Origin")
        self.end_headers()

    def do_GET(self):
        if self.path != "/device-name":
            self.send_json(404, {"error": "Not found"})
            return

        if self.headers.get("Origin") != ALLOWED_ORIGIN:
            self.send_json(403, {"error": "Website not allowed"})
            return

        self.send_json(200, {
            "device_name": socket.gethostname()
        })

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    server = HTTPServer((HOST, PORT), DeviceHandler)

    print("SYSTEM-BREACH device helper is running.")
    print("Only this computer can connect to it.")
    print("Keep this window open while using the website.")
    print("Press CTRL+C to stop.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nDevice helper stopped.")
        server.server_close()
