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

Room code: at the start the proxy makes a short random code, e.g.
"katze-7k3m", and prints the full address with it:
    http://<this-laptop's-address>:8787/katze-7k3m/v1
Put exactly this address into the creator, step 4, AI "napchat
proxy". It travels with the setup (file, link, QR code) to the
devices. Requests without the right code are refused, so other
people in the Wi-Fi and other websites cannot chat on your key.
To keep the same code after a restart (old QR codes keep working),
set NAPCHAT_ROOM, e.g. NAPCHAT_ROOM=katze-7k3m.

Start napchat itself with tools/serve.py on the same laptop: a page
from https (GitHub Pages) may not call a plain-http address in the
local network.

Safety, kept simple:
- Only POST <room>/v1/chat/completions is passed on, nothing else.
  Answers that come word by word ("stream") are passed on piece by
  piece, as they arrive.
- Requests are at most 64 KB. A device that stops sending halfway
  is cut off after READ_WAIT seconds, so it cannot block the proxy.
- Every answer is at most 600 tokens (a few paragraphs) and comes
  once (n = 1), whatever the setup asks for: a bot that rambles on
  cannot run up the costs.
- At most 10 requests per minute from one device and 30 per minute
  in total, so one busy group cannot block the others and the costs
  stay small. Wrong room codes count, too (no guessing).
- At most 20 connections at the same time (MAX_OPEN). One more gets
  "429 slow down" at once, so many open connections cannot use up
  the laptop.
- Redirects from the provider are not followed: the key goes only
  to the address given at the start.
- Use a project key with a spending limit, only for the workshop,
  and delete it afterwards.
When you stop the proxy (Ctrl+C), it says how many chats it passed
on. Only standard Python, nothing to install. Nothing is logged to
files.
"""

from getpass import getpass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import hmac
import json
import os
import re
import secrets
import sys
import threading
import time
import urllib.error
import urllib.request

from lan_address import lan_address

MAX_BODY = 64 * 1024
MAX_TOKENS = 600
PER_DEVICE = 10
PER_MINUTE = 30
WAIT = 90
# Longest silence while a device sends its request (seconds).
READ_WAIT = 15
# Most connections at the same time (each one is a thread).
MAX_OPEN = 20
# Room codes: small letters, digits and "-" (safe in a link).
ROOM_PATTERN = re.compile(r"^[a-z0-9-]{6,40}$")
# No 0/o and 1/l/i: easy to read out and to type.
ROOM_LETTERS = "abcdefghjkmnpqrstuvwxyz23456789"
ROOM_WORDS = ["katze", "pfote", "miau", "kater", "tatze", "nap"]

CORS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    """Never follow a redirect: it would carry the key elsewhere."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        """Say no: urllib then reports the redirect as an HTTPError."""
        return None


# Opens the provider's address, and nothing it points on to.
OPEN = urllib.request.build_opener(NoRedirect).open


class Limit:
    """At most `per_minute` requests in any 60 seconds, per name."""

    def __init__(self, per_minute):
        """Start with no requests for anybody."""
        self.per_minute = per_minute
        self.times = {}
        self.lock = threading.Lock()

    def allow(self, who="all"):
        """True if one more request from `who` fits into the minute."""
        with self.lock:
            now = time.monotonic()
            # Forget old times, and devices that have been quiet.
            for name in list(self.times):
                self.times[name] = [t for t in self.times[name]
                                    if now - t < 60]
                if not self.times[name]:
                    del self.times[name]
            recent = self.times.setdefault(who, [])
            if len(recent) >= self.per_minute:
                return False
            recent.append(now)
            return True


class Count:
    """How many chats were passed on and refused (shown at the end)."""

    def __init__(self):
        """Start at zero."""
        self.passed = 0
        self.refused = 0
        self.lock = threading.Lock()

    def add(self, passed):
        """Count one request: passed on (True) or refused (False)."""
        with self.lock:
            if passed:
                self.passed += 1
            else:
                self.refused += 1


def make_room():
    """A short random room code that is easy to read, e.g. katze-7k3m."""
    tail = "".join(secrets.choice(ROOM_LETTERS) for _ in range(6))
    return f"{secrets.choice(ROOM_WORDS)}-{tail}"


def room_of(path):
    """The room code in a chat path, "" if it has none, None if the
    path is no chat path at all.

    Accepted: /<room>/v1/chat/completions and /<room>/chat/completions.
    """
    parts = path.split("?", 1)[0].strip("/").split("/")
    if parts[-2:] != ["chat", "completions"]:
        return None
    rest = parts[:-2]
    if rest[-1:] == ["v1"]:
        rest = rest[:-1]
    return rest[0] if len(rest) == 1 else ""


def limit_answer(body):
    """The chat request with a capped answer length, as bytes.

    max_tokens (and max_completion_tokens, which newer models use) is
    set to at most MAX_TOKENS, and only one answer is asked for.
    Returns None if the body is no JSON object (no chat at all).
    """
    try:
        chat = json.loads(body)
    except ValueError:
        return None
    if not isinstance(chat, dict):
        return None
    names = [n for n in ("max_tokens", "max_completion_tokens")
             if n in chat] or ["max_tokens"]
    for name in names:
        wanted = chat.get(name)
        ok = isinstance(wanted, int) and not isinstance(wanted, bool)
        chat[name] = min(wanted, MAX_TOKENS) \
            if ok and wanted > 0 else MAX_TOKENS
    chat["n"] = 1
    return json.dumps(chat).encode()


class ProxyServer(ThreadingHTTPServer):
    """A threading server with at most `max_open` connections.

    One more is answered "429 slow down" at once and closed, without
    a thread of its own.
    """

    daemon_threads = True
    BUSY = (b"HTTP/1.0 429 Too Many Requests\r\n"
            b"Access-Control-Allow-Origin: *\r\n"
            b"Content-Type: application/json\r\n"
            b"Content-Length: 21\r\nConnection: close\r\n\r\n"
            b'{"error":"slow down"}')

    def __init__(self, address, handler, max_open=MAX_OPEN):
        self.open_slots = threading.BoundedSemaphore(max_open)
        super().__init__(address, handler)

    def process_request(self, request, client_address):
        """Take a slot, or say "slow down" when all are in use."""
        if not self.open_slots.acquire(blocking=False):
            try:
                request.sendall(self.BUSY)
            except OSError:
                pass
            self.shutdown_request(request)
            return
        try:
            super().process_request(request, client_address)
        except Exception:
            self.open_slots.release()
            raise

    def process_request_thread(self, request, client_address):
        """Handle the connection; give the slot back afterwards."""
        try:
            super().process_request_thread(request, client_address)
        finally:
            self.open_slots.release()


def make_handler(upstream, key, room, device, total, count):
    """Build the request handler for one provider, key and room.

    `device` and `total` are Limit objects, `count` is a Count.
    """

    class Handler(BaseHTTPRequestHandler):
        """Pass chats on to the provider, with the key added."""

        # Cut off a device that stops sending (socket timeout).
        timeout = READ_WAIT

        def send(self, status, body=b"", kind="application/json"):
            """Answer with a status, CORS headers and a body."""
            self.send_response(status)
            for name, value in CORS.items():
                self.send_header(name, value)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def refuse(self, status, body):
            """Say no, and count it."""
            count.add(False)
            self.send(status, body)

        def do_OPTIONS(self):
            """The browser asks first whether it may send (CORS)."""
            self.send(204)

        def do_GET(self):
            """A short sign of life, e.g. to test the address.

            It never shows the room code.
            """
            self.send(200, b"napchat proxy is running\n", "text/plain")

        def do_POST(self):
            """Check the request, add the key, forward, answer."""
            given = room_of(self.path)
            if given is None:
                return self.refuse(404, b'{"error":"only chat"}')
            # Before the code check: guessing codes costs requests.
            if not device.allow(self.client_address[0]):
                return self.refuse(429, b'{"error":"slow down"}')
            if not hmac.compare_digest(given.encode(), room.encode()):
                # 403: napchat says "check the key / address".
                return self.refuse(403, b'{"error":"room code"}')
            try:
                size = int(self.headers.get("Content-Length") or 0)
            except ValueError:
                size = 0
            if size <= 0 or size > MAX_BODY:
                return self.refuse(413, b'{"error":"too big"}')
            body = limit_answer(self.rfile.read(size))
            if body is None:
                return self.refuse(400, b'{"error":"no chat"}')
            if not total.allow():
                return self.refuse(429, b'{"error":"slow down"}')
            self.forward(body)

        def forward(self, body):
            """Send the chat to the provider and pass the answer back."""
            request = urllib.request.Request(
                upstream + "/chat/completions", data=body, method="POST",
                headers={"Content-Type": "application/json",
                         "Authorization": f"Bearer {key}"})
            try:
                with OPEN(request, timeout=WAIT) as reply:
                    count.add(True)
                    kind = reply.headers.get("Content-Type", "")
                    if kind.startswith("text/event-stream"):
                        return self.stream(reply)
                    self.send(reply.status, reply.read())
            except urllib.error.HTTPError as error:
                if 300 <= error.code < 400:
                    # A redirect: not followed (see NoRedirect).
                    return self.refuse(502, b'{"error":"redirect"}')
                # Pass the status on (401, 404, 429 …): napchat
                # explains it in plain words. The provider's text is
                # not passed on: it could repeat parts of the key.
                self.refuse(error.code, b'{"error":"provider"}')
            except (urllib.error.URLError, TimeoutError):
                self.refuse(502, b'{"error":"no answer"}')

        def stream(self, reply):
            """Pass a word-by-word answer on, piece by piece.

            No length is known in advance: the answer ends when the
            connection closes (HTTP/1.0, as this server speaks).
            """
            self.send_response(reply.status)
            for name, value in CORS.items():
                self.send_header(name, value)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.end_headers()
            try:
                while piece := reply.read1(4096):
                    self.wfile.write(piece)
                    self.wfile.flush()
            except (OSError, TimeoutError):
                # Provider or device went away: just stop.
                pass

        def log_message(self, format, *args):
            """No access log: chats stay private."""

    return Handler


def read_room():
    """The room code from NAPCHAT_ROOM, or a new random one."""
    room = os.environ.get("NAPCHAT_ROOM", "").strip().lower()
    if not room:
        return make_room()
    if not ROOM_PATTERN.match(room):
        sys.exit("NAPCHAT_ROOM: 6 to 40 small letters, digits or '-'.")
    return room


def main():
    """Read provider, port, key and room code; start the proxy."""
    if len(sys.argv) < 2 or not sys.argv[1].startswith("https://"):
        sys.exit("Usage: python3 tools/proxy.py https://<provider>/v1 "
                 "[port]")
    upstream = sys.argv[1].rstrip("/")
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8787
    key = os.environ.get("NAPCHAT_KEY") or getpass("API key (hidden): ")
    if not key.strip():
        sys.exit("No key given.")
    room = read_room()
    count = Count()
    handler = make_handler(upstream, key.strip(), room,
                           Limit(PER_DEVICE), Limit(PER_MINUTE), count)
    server = ProxyServer(("0.0.0.0", port), handler)
    print(f"napchat proxy → {upstream}")
    print(f"Room code: {room}")
    print("In the creator, step 4: AI 'napchat proxy', address")
    print(f"    http://{lan_address() or '<this-laptop>'}:{port}/{room}/v1")
    print()
    print("Note: every device in this network can reach the proxy.")
    print("Only the room code keeps others out – use it only in the")
    print("workshop network, not in a café or a public Wi-Fi.")
    print(f"Limits: {PER_DEVICE} chats per minute per device, "
          f"{PER_MINUTE} in total,")
    print(f"{MAX_OPEN} connections at the same time, answers up to "
          f"{MAX_TOKENS} tokens.")
    print("Stop: Ctrl+C – and delete the key at the provider after "
          "the workshop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print(f"\nStopped. {count.passed} chat(s) passed on, "
              f"{count.refused} refused or failed.")


if __name__ == "__main__":
    main()
