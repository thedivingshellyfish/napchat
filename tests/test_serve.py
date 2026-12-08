#!/usr/bin/env python3
"""Tests for tools/serve.py: only what the page needs is served.

    python3 -m unittest discover -s tests
"""

from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import sys
import threading
import unittest
import urllib.error
import urllib.request

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import serve  # noqa: E402  (after the path is set)


class ServeTest(unittest.TestCase):
    """Start serve.py's handler on a free port and ask for paths."""

    @classmethod
    def setUpClass(cls):
        handler = partial(serve.QuietHandler, directory=str(serve.ROOT))
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=cls.server.serve_forever,
                         daemon=True).start()
        cls.base = f"http://127.0.0.1:{cls.server.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def status(self, path, method="GET"):
        """The HTTP status for a path."""
        request = urllib.request.Request(self.base + path, method=method)
        try:
            with urllib.request.urlopen(request, timeout=5) as response:
                return response.status
        except urllib.error.HTTPError as error:
            return error.code

    def test_page_files_are_served(self):
        for path in ("/", "/index.html", "/sw.js", "/manifest.webmanifest",
                     "/lan.json", "/js/app/main.js", "/css/main.css",
                     "/content/en/ui.md", "/assets/favicon.svg",
                     "/index.html?v=1"):
            with self.subTest(path=path):
                self.assertEqual(self.status(path), 200)

    def test_head_works_for_page_files(self):
        self.assertEqual(self.status("/index.html", "HEAD"), 200)
        self.assertEqual(self.status("/tools/proxy.py", "HEAD"), 404)

    def test_everything_else_is_refused(self):
        for path in ("/tools/serve.py", "/tests/smoke.cjs", "/docs/",
                     "/README.md", "/CHANGELOG.md", "/.git/config",
                     "/.github/dependabot.yml", "/js/../tools/proxy.py",
                     "/js/%2e%2e/tools/proxy.py", "/js/", "/js",
                     "/content/", "/assets/.hidden", "/js//app/main.js",
                     "/js/missing.js"):
            with self.subTest(path=path):
                self.assertEqual(self.status(path), 404)


if __name__ == "__main__":
    unittest.main()
