#!/usr/bin/env python3
"""Keep the API key on the facilitator's laptop, not on the tablets.

The workshop devices talk to this small proxy. The proxy adds the API
key and passes the chat on to the AI provider. So the key never
reaches a tablet, a setup file, a link or a QR code.

Usage:
    python3 tools/proxy.py https://api.mistral.ai/v1
    python3 tools/proxy.py https://api.mistral.ai/v1 8787

The key is read from the environment variable NAPCHAT_KEY, or typed in
when the proxy starts (hidden). Never put it on the command line:
other programs on the computer could read it there.

In the creator, step 4, choose "napchat proxy" and set the address to
http://<this-laptop's-address>:8787/v1. Start napchat itself with
tools/serve.py on the same laptop: a page from https (GitHub Pages)
may not call a plain-http address in the local network.

Safety, kept simple:
- Only POST /v1/chat/completions is passed on, nothing else.
- Requests are at most 64 KB; at most 30 chats per minute in total.
- Use a project key with a spending limit, only for the workshop,
  and delete it afterwards.
Only standard Python, nothing to install. Nothing is logged to files.
"""

from getpass import getpass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import os
import sys
import threading
import time
import urllib.error
import urllib.request

MAX_BODY = 64 * 1024
PER_MINUTE = 30
WAIT = 90

CORS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
}


class Limit:
    """At most PER_MINUTE requests in any 60 seconds (all devices)."""

    def __init__(self):
        """Start with an empty list of request times."""
        self.times = []
        self.lock = threading.Lock()

    def allow(self):
        """True if one more request fits into the last minute."""
        with self.lock:
            now = time.monotonic()
            self.times = [t for t in self.times if now - t < 60]
            if len(self.times) >= PER_MINUTE:
                return False
            self.times.append(now)
            return True


def make_handler(upstream, key, limit):
    """Build the request handler for one provider and key."""

    class Handler(BaseHTTPRequestHandler):
        """Pass chats on to the provider, with the key added."""

        def send(self, status, body=b"", kind="application/json"):
            """Answer with a status, CORS headers and a body."""
            self.send_response(status)
            for name, value in CORS.items():
                self.send_header(name, value)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_OPTIONS(self):
            """The browser asks first whether it may send (CORS)."""
            self.send(204)

        def do_GET(self):
            """A short sign of life, e.g. to test the address."""
            self.send(200, b"napchat proxy is running\n", "text/plain")

        def do_POST(self):
            """Check the request, add the key, forward, answer."""
            if self.path.rstrip("/") not in ("/v1/chat/completions",
                                             "/chat/completions"):
                return self.send(404, b'{"error":"only chat"}')
            size = int(self.headers.get("Content-Length") or 0)
            if size <= 0 or size > MAX_BODY:
                return self.send(413, b'{"error":"too big"}')
            if not limit.allow():
                return self.send(429, b'{"error":"slow down"}')
            body = self.rfile.read(size)
            request = urllib.request.Request(
                upstream + "/chat/completions", data=body, method="POST",
                headers={"Content-Type": "application/json",
                         "Authorization": f"Bearer {key}"})
            try:
                with urllib.request.urlopen(request, timeout=WAIT) as reply:
                    self.send(reply.status, reply.read())
            except urllib.error.HTTPError as error:
                # Pass the status on (401, 404, 429 …): napchat
                # explains it in plain words.
                self.send(error.code, b'{"error":"provider"}')
            except (urllib.error.URLError, TimeoutError):
                self.send(502, b'{"error":"no answer"}')

        def log_message(self, format, *args):
            """No access log: chats stay private."""

    return Handler


def main():
    """Read provider, port and key; start the proxy."""
    if len(sys.argv) < 2 or not sys.argv[1].startswith("https://"):
        sys.exit("Usage: python3 tools/proxy.py https://<provider>/v1 "
                 "[port]")
    upstream = sys.argv[1].rstrip("/")
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8787
    key = os.environ.get("NAPCHAT_KEY") or getpass("API key (hidden): ")
    if not key.strip():
        sys.exit("No key given.")
    handler = make_handler(upstream, key.strip(), Limit())
    server = ThreadingHTTPServer(("0.0.0.0", port), handler)
    print(f"napchat proxy runs on http://localhost:{port}/v1 → {upstream}")
    print("In the creator: AI 'napchat proxy', address "
          f"http://<this-laptop>:{port}/v1   (stop: Ctrl+C)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
