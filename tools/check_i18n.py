#!/usr/bin/env python3
"""Check that every language has the same texts as English.

1. content/<lang>/ui.md: same keys as content/en/ui.md
2. content/<lang>/**.md: same files as content/en/
English is the system language, so it is the reference.
Exit code 1 if something is missing.
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
KEY = re.compile(r"^- ([a-zA-Z0-9_.-]+): ")


def ui_keys(lang):
    """Return the set of UI keys of one language."""
    path = CONTENT / lang / "ui.md"
    lines = path.read_text(encoding="utf-8").splitlines()
    return {m.group(1) for m in map(KEY.match, lines) if m}


def files(lang):
    """Return all Markdown and JSON files of one language (relative)."""
    base = CONTENT / lang
    found = [*base.rglob("*.md"), *base.rglob("*.json")]
    return {p.relative_to(base) for p in found}


def main():
    """Compare every language with English and report gaps."""
    problems = 0
    reference_keys, reference_files = ui_keys("en"), files("en")
    for folder in sorted(CONTENT.iterdir()):
        lang = folder.name
        if lang == "en" or not folder.is_dir():
            continue
        for key in sorted(reference_keys - ui_keys(lang)):
            print(f"{lang}: missing UI key {key}")
            problems += 1
        for key in sorted(ui_keys(lang) - reference_keys):
            print(f"{lang}: extra UI key {key} (not in English)")
            problems += 1
        for path in sorted(reference_files - files(lang)):
            print(f"{lang}: missing file {path}")
            problems += 1
    print(f"{problems} problem(s).")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
