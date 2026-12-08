#!/usr/bin/env python3
"""Tests for tools/proxy.py – no internet needed.

The test starts a pretend AI provider on this computer and the proxy
in front of it, then checks that the proxy:
- passes chats on with the key added, only with the right room code,
- passes word-by-word answers (stream) on piece by piece,
- caps the answer length and asks for one answer only,
- refuses other paths, empty and too big requests,
- keeps the limits per device and in total,
- never shows the key or the room code in an answer,
- never follows a redirect (the key would go along),
- cuts off a device that stops sending halfway.

    python3 -m unittest discover -s tests
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import socket
import sys
import threading
import time
import unittest
import urllib.error
import urllib.request

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import proxy  # noqa: E402  (after the path is set)

KEY = "sk-test-secret-1234"
ROOM = "katze-abc234"
ANSWER = {"choices": [{"message": {"content": "Miau!"}}]}
# A word-by-word answer, as providers send it with "stream": true.
PIECES = [b'data: {"choices":[{"delta":{"content":"Mi"}}]}\n\n',
          b'data: {"choices":[{"delta":{"content":"au!"}}]}\n\n',
          b"data: [DONE]\n\n"]


def pretend_provider(seen):
    """A tiny AI provider that remembers what it got.

    Path /bad answers with an error that repeats the key, like a
    careless provider could.
    """

    class Provider(BaseHTTPRequestHandler):
        """Answer every chat with ANSWER (or an error, see above)."""

        def do_POST(self):
            """Remember the request, then answer."""
            size = int(self.headers.get("Content-Length") or 0)
            seen.append({"path": self.path,
                         "auth": self.headers.get("Authorization"),
                         "body": self.rfile.read(size)})
            if b'"stream": true' in seen[-1]["body"]:
                return self.stream()
            if self.path.startswith("/moved"):
                # Points on to another address: must not be followed.
                self.send_response(302)
                self.send_header("Location", "/v1/chat/completions")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            if self.path.startswith("/bad"):
                body = f"wrong key {KEY}".encode()
                self.send_response(401)
            else:
                body = json.dumps(ANSWER).encode()
                self.send_response(200)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def stream(self):
            """Answer word by word, in chunks, like real providers."""
            self.protocol_version = "HTTP/1.1"
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Transfer-Encoding", "chunked")
            self.end_headers()
            for piece in PIECES:
                self.wfile.write(b"%x\r\n%s\r\n" % (len(piece), piece))
                self.wfile.flush()
            self.wfile.write(b"0\r\n\r\n")
            self.close_connection = True

        def log_message(self, format, *args):
            """Keep the test output calm."""

    return Provider


def start(handler):
    """Run a server on a free port; return it and its base address."""
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}"


class ProxyTest(unittest.TestCase):
    """The proxy between a pretend device and a pretend provider."""

    def setUp(self):
        """Start provider and proxy (fresh limits for every test)."""
        self.seen = []
        self.provider, provider_url = start(pretend_provider(self.seen))
        self.make_proxy(provider_url + "/v1")

    def make_proxy(self, upstream, device=10, total=30):
        """(Re)start the proxy with the given limits."""
        if getattr(self, "proxy", None):
            self.proxy.shutdown()
            self.proxy.server_close()
        self.count = proxy.Count()
        handler = proxy.make_handler(
            upstream, KEY, ROOM, proxy.Limit(device),
            proxy.Limit(total), self.count)
        self.proxy, self.url = start(handler)

    def tearDown(self):
        """Stop both servers."""
        for server in (self.proxy, self.provider):
            server.shutdown()
            server.server_close()

    def post(self, path, body=b'{"model":"m","messages":[]}'):
        """Send a request like napchat does; return (status, body)."""
        request = urllib.request.Request(
            self.url + path, data=body, method="POST",
            headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(request, timeout=10) as reply:
                return reply.status, reply.read()
        except urllib.error.HTTPError as error:
            return error.code, error.read()

    def test_chat_passes_with_room_code(self):
        """Right code: the chat arrives with the key, answer comes back."""
        status, body = self.post(f"/{ROOM}/v1/chat/completions")
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body), ANSWER)
        self.assertEqual(self.seen[0]["auth"], f"Bearer {KEY}")
        self.assertEqual(self.seen[0]["path"], "/v1/chat/completions")
        self.assertEqual(self.count.passed, 1)

    def test_stream_is_passed_on(self):
        """A word-by-word answer arrives whole, as a stream."""
        request = urllib.request.Request(
            self.url + f"/{ROOM}/v1/chat/completions",
            data=b'{"model":"m","stream": true,"messages":[]}',
            method="POST", headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(request, timeout=10) as reply:
            self.assertEqual(reply.headers["Content-Type"],
                             "text/event-stream")
            self.assertEqual(reply.read(), b"".join(PIECES))
        self.assertEqual(self.seen[0]["auth"], f"Bearer {KEY}")

    def test_answer_length_is_capped(self):
        """max_tokens is set, lowered, kept or fixed; n is always 1."""
        path = f"/{ROOM}/v1/chat/completions"
        cases = [(b'{"model":"m"}', {"max_tokens": proxy.MAX_TOKENS}),
                 (b'{"max_tokens":99999,"n":5}',
                  {"max_tokens": proxy.MAX_TOKENS}),
                 (b'{"max_tokens":50}', {"max_tokens": 50}),
                 (b'{"max_tokens":"lots"}',
                  {"max_tokens": proxy.MAX_TOKENS}),
                 (b'{"max_completion_tokens":5000}',
                  {"max_completion_tokens": proxy.MAX_TOKENS})]
        for body, wanted in cases:
            self.assertEqual(self.post(path, body)[0], 200, body)
            sent = json.loads(self.seen[-1]["body"])
            for name, value in wanted.items():
                self.assertEqual(sent[name], value, body)
            self.assertEqual(sent["n"], 1, body)

    def test_no_json_is_refused(self):
        """A body that is no chat (no JSON object) does not go on."""
        path = f"/{ROOM}/v1/chat/completions"
        for body in (b"hello", b"[1,2]", b'"text"'):
            self.assertEqual(self.post(path, body)[0], 400, body)
        self.assertEqual(self.seen, [])

    def test_path_without_v1(self):
        """/<room>/chat/completions works, too."""
        status, _ = self.post(f"/{ROOM}/chat/completions")
        self.assertEqual(status, 200)

    def test_wrong_or_missing_room_code(self):
        """Without the right code nothing reaches the provider."""
        for path in ("/v1/chat/completions", "/chat/completions",
                     "/katze-wrong1/v1/chat/completions",
                     f"/{ROOM}x/v1/chat/completions",
                     f"/a/{ROOM}/v1/chat/completions"):
            status, body = self.post(path)
            self.assertEqual(status, 403, path)
            self.assertNotIn(ROOM.encode(), body)
        self.assertEqual(self.seen, [])

    def test_only_chat_paths(self):
        """Other paths are refused, even with the right code."""
        for path in (f"/{ROOM}/v1/models", f"/{ROOM}/v1/embeddings",
                     "/", f"/{ROOM}"):
            status, _ = self.post(path)
            self.assertEqual(status, 404, path)
        self.assertEqual(self.seen, [])

    def test_size_limits(self):
        """Empty and too big requests are refused."""
        path = f"/{ROOM}/v1/chat/completions"
        self.assertEqual(self.post(path, b"")[0], 413)
        big = b"x" * (proxy.MAX_BODY + 1)
        self.assertEqual(self.post(path, big)[0], 413)
        self.assertEqual(self.seen, [])

    def test_limit_per_device(self):
        """One device gets at most its share per minute."""
        self.make_proxy(self.seen_url(), device=3, total=30)
        path = f"/{ROOM}/v1/chat/completions"
        codes = [self.post(path)[0] for _ in range(5)]
        self.assertEqual(codes, [200, 200, 200, 429, 429])

    def test_wrong_codes_count_for_the_device(self):
        """Guessing room codes uses up the device's requests."""
        self.make_proxy(self.seen_url(), device=3, total=30)
        for _ in range(3):
            self.post("/guess-123456/v1/chat/completions")
        status, _ = self.post(f"/{ROOM}/v1/chat/completions")
        self.assertEqual(status, 429)

    def test_limit_in_total(self):
        """All devices together get at most the total per minute."""
        self.make_proxy(self.seen_url(), device=10, total=2)
        path = f"/{ROOM}/v1/chat/completions"
        codes = [self.post(path)[0] for _ in range(3)]
        self.assertEqual(codes, [200, 200, 429])

    def test_provider_error_hides_key(self):
        """The provider's error text is not passed on (it has the key)."""
        provider = self.seen_url().replace("/v1", "/bad")
        self.make_proxy(provider)
        status, body = self.post(f"/{ROOM}/v1/chat/completions")
        self.assertEqual(status, 401)
        self.assertNotIn(KEY.encode(), body)
        self.assertEqual(self.count.refused, 1)

    def test_redirect_is_not_followed(self):
        """A redirect from the provider: the key goes nowhere else."""
        self.make_proxy(self.seen_url().replace("/v1", "/moved"))
        status, body = self.post(f"/{ROOM}/v1/chat/completions")
        self.assertEqual(status, 502)
        self.assertNotIn(KEY.encode(), body)
        # Only the first request reached the provider, none followed.
        self.assertEqual([s["path"] for s in self.seen],
                         ["/moved/chat/completions"])
        self.assertEqual(self.count.refused, 1)

    def test_device_that_stops_sending_is_cut_off(self):
        """Half a request, then silence: the proxy closes after a while."""
        old = proxy.READ_WAIT
        proxy.READ_WAIT = 1
        try:
            self.make_proxy(self.seen_url())
        finally:
            proxy.READ_WAIT = old
        port = int(self.url.rsplit(":", 1)[1])
        with socket.create_connection(("127.0.0.1", port)) as device:
            device.sendall(f"POST /{ROOM}/v1/chat/completions HTTP/1.1"
                           "\r\nContent-Length: 100\r\n\r\n{".encode())
            device.settimeout(5)
            # "" = the proxy closed the connection (no wait for ever).
            self.assertEqual(device.recv(1024), b"")
        self.assertEqual(self.seen, [])

    def test_too_many_connections_at_once(self):
        """All slots in use: one more is told to slow down at once."""
        handler = proxy.make_handler(
            self.seen_url(), KEY, ROOM, proxy.Limit(10), proxy.Limit(30),
            proxy.Count())
        server = proxy.ProxyServer(("127.0.0.1", 0), handler, max_open=2)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        port = server.server_address[1]
        try:
            # Two devices that open a connection and say nothing.
            quiet = [socket.create_connection(("127.0.0.1", port))
                     for _ in range(2)]
            time.sleep(0.3)
            with socket.create_connection(("127.0.0.1", port)) as third:
                third.settimeout(5)
                self.assertIn(b"429", third.recv(1024))
            for device in quiet:
                device.close()
            time.sleep(0.3)
            # Slots free again: a chat passes.
            url = f"http://127.0.0.1:{port}"
            request = urllib.request.Request(
                url + f"/{ROOM}/v1/chat/completions", method="POST",
                data=b'{"model":"m","messages":[]}',
                headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(request, timeout=10) as reply:
                self.assertEqual(reply.status, 200)
        finally:
            server.shutdown()
            server.server_close()

    def test_get_and_options_show_no_secrets(self):
        """Sign of life and CORS answer: no key, no room code."""
        with urllib.request.urlopen(self.url + "/", timeout=10) as reply:
            body = reply.read()
        self.assertNotIn(KEY.encode(), body)
        self.assertNotIn(ROOM.encode(), body)
        request = urllib.request.Request(
            self.url + f"/{ROOM}/v1/chat/completions", method="OPTIONS")
        with urllib.request.urlopen(request, timeout=10) as reply:
            self.assertEqual(reply.status, 204)

    def seen_url(self):
        """The pretend provider's address (with /v1)."""
        port = self.provider.server_address[1]
        return f"http://127.0.0.1:{port}/v1"


class RoomTest(unittest.TestCase):
    """Room codes and paths, without any server."""

    def test_new_codes_are_valid_and_differ(self):
        """New codes fit the pattern and are not the same each time."""
        codes = {proxy.make_room() for _ in range(50)}
        self.assertGreater(len(codes), 45)
        for code in codes:
            self.assertRegex(code, proxy.ROOM_PATTERN)

    def test_room_of(self):
        """The code is read from the path; other paths give None."""
        self.assertEqual(proxy.room_of("/ab/v1/chat/completions"), "ab")
        self.assertEqual(proxy.room_of("/ab/chat/completions/"), "ab")
        self.assertEqual(proxy.room_of("/v1/chat/completions"), "")
        self.assertEqual(proxy.room_of("/a/b/v1/chat/completions"), "")
        self.assertIsNone(proxy.room_of("/ab/v1/models"))


if __name__ == "__main__":
    unittest.main()
