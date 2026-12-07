#!/usr/bin/env python3
"""Write the file list and the version into sw.js (offline version).

The service worker (sw.js) keeps a copy of these files, so napchat
also runs without internet once it was opened. The version is a
short fingerprint of all files: when any file changes, the browser
loads a fresh copy.

Run this after changing any file napchat shows (JavaScript, CSS,
texts, pictures). The CI checks that sw.js is up to date.
"""

from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SW = ROOT / "sw.js"
BEGIN = "// offline:start"
END = "// offline:end"
# What the browser needs to show napchat, relative to the root.
SINGLE = ["./", "index.html", "manifest.webmanifest", "css/main.css"]
GLOBS = ["assets/*", "js/**/*.js", "content/**/*.md",
         "content/**/*.json"]


def files():
    """All files napchat serves, sorted, without duplicates."""
    found = set()
    for pattern in GLOBS:
        found.update(p.relative_to(ROOT).as_posix()
                     for p in ROOT.glob(pattern) if p.is_file())
    return SINGLE + sorted(found)


def version(names):
    """A short fingerprint of the names and contents of all files."""
    digest = sha256()
    for name in names:
        path = ROOT / ("index.html" if name == "./" else name)
        digest.update(name.encode() + b"\0" + path.read_bytes())
    return digest.hexdigest()[:12]


def main():
    """Replace the block between the markers in sw.js."""
    names = files()
    lines = "".join(f'  "{n}",\n' for n in names)
    block = (f'const VERSION = "{version(names)}";\n'
             f"const FILES = [\n{lines}];\n")
    text = SW.read_text(encoding="utf-8")
    head, rest = text.split(BEGIN, 1)
    _, tail = rest.split(END, 1)
    SW.write_text(f"{head}{BEGIN}\n{block}{END}{tail}", encoding="utf-8")
    print(f"sw.js lists {len(names)} files for the offline version")


if __name__ == "__main__":
    main()
