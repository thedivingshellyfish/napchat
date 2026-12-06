#!/usr/bin/env python3
"""Check that code lines are not too long (project rule: max 80).

Checks .js, .scss, .py and .html files. Markdown is not checked,
because long table rows are normal there.
Exit code 1 if a line is too long, so it can run in CI.
"""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
LIMIT = 80
SUFFIXES = {".js", ".scss", ".py", ".html"}
SKIP = {".git", "css", "node_modules"}
GENERATED = {"parts.js"}  # written by tools/extract_cat_parts.py


def long_lines():
    """Yield (file, line number, length) for every line over LIMIT."""
    for path in sorted(ROOT.rglob("*")):
        if path.suffix not in SUFFIXES or SKIP & set(path.parts):
            continue
        if path.name in GENERATED:
            continue
        text = path.read_text(encoding="utf-8")
        for number, line in enumerate(text.splitlines(), start=1):
            if len(line) > LIMIT:
                yield path.relative_to(ROOT), number, len(line)


def main():
    """Print every long line and set the exit code."""
    found = list(long_lines())
    for path, number, length in found:
        print(f"{path}:{number}: {length} characters")
    print(f"{len(found)} long line(s), limit {LIMIT}.")
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
