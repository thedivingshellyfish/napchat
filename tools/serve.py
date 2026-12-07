#!/usr/bin/env python3
"""Run napchat on this computer, without internet.

Usage:
    python3 tools/serve.py          # http://localhost:8000
    python3 tools/serve.py 8080     # another port
    python3 tools/serve.py --open   # also open napchat in the browser
On Windows, type "py" instead of "python3". Or double-click the start
file in the napchat folder (start-napchat-windows.bat, …-mac.command,
…-linux.sh): it does the same with --open.

At the start it shows both addresses to copy:
- this computer: http://localhost:8000
- tablets in the same Wi-Fi: http://<this-computer's-address>:8000
Then the page and a local AI model (e.g. Ollama) both use plain http,
which browsers allow.

It listens on IPv4 and IPv6, so "localhost" works on every system,
whichever of the two the computer picks for it.
It also answers /lan.json with the Wi-Fi address, so setup links and
QR codes made on this laptop lead tablets to it (not to "localhost").
Only the napchat folder is served. Nothing is logged to files.
"""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import errno
import json
import socket
import sys
import webbrowser

from lan_address import lan_address

ROOT = Path(__file__).resolve().parent.parent


class QuietHandler(SimpleHTTPRequestHandler):
    """Serve files and keep the console calm (no access log)."""

    def do_GET(self):
        """Files as usual; lan.json tells the page the Wi-Fi address.

        napchat uses it for setup links and QR codes, so tablets get
        the laptop's address instead of "localhost" (their own).
        """
        if self.path.split("?", 1)[0] != "/lan.json":
            return super().do_GET()
        lan = lan_address()
        port = self.server.server_address[1]
        address = f"http://{lan}:{port}" if lan else ""
        body = json.dumps({"address": address}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        """Do not print a line for every request."""


class DualStackServer(ThreadingHTTPServer):
    """Listen on IPv6 and IPv4 at once (where the computer can)."""

    address_family = socket.AF_INET6

    def server_bind(self):
        """Accept IPv4, too, on the same port."""
        try:
            self.socket.setsockopt(socket.IPPROTO_IPV6,
                                   socket.IPV6_V6ONLY, 0)
        except (AttributeError, OSError):
            pass
        super().server_bind()


def make_server(port, handler):
    """IPv6 + IPv4 if possible, else IPv4 only (old systems)."""
    try:
        return DualStackServer(("::", port), handler)
    except OSError as error:
        if error.errno == errno.EADDRINUSE:
            raise
        return ThreadingHTTPServer(("0.0.0.0", port), handler)


def main():
    """Start the server on the chosen port and show the addresses."""
    args = [a for a in sys.argv[1:] if a != "--open"]
    port = int(args[0]) if args else 8000
    handler = partial(QuietHandler, directory=str(ROOT))
    try:
        server = make_server(port, handler)
    except OSError:
        sys.exit(f"Port {port} is busy – is napchat already running?\n"
                 f"Another port: python3 tools/serve.py {port + 1}")
    here = f"http://localhost:{port}"
    lan = lan_address()
    print("napchat runs.  (stop: Ctrl+C or close this window)\n")
    print(f"  On this computer:          {here}")
    if lan:
        print(f"  Tablets in the same Wi-Fi: http://{lan}:{port}")
    else:
        print("  Tablets: no network found – only this computer.")
    print("\n  Always use the same address on one device: setups are")
    print("  saved per address (localhost and 127.0.0.1 count as two).")
    if "--open" in sys.argv:
        webbrowser.open(here)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
