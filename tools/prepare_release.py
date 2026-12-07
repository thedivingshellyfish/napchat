#!/usr/bin/env python3
"""Check a release and write its notes (used by the release workflow).

    python3 tools/prepare_release.py           # check the version only
    python3 tools/prepare_release.py v1.0.0    # check tag, write notes

The version lives in js/app/version.js. For a release:
- the tag must be "v" + that version,
- CHANGELOG.md needs a heading "## <version>" (e.g. "## 1.0.0 – …").
Then release-notes.md gets that part of the CHANGELOG plus a short
download note. Exit code 1 if anything does not match.
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
VERSION_FILE = ROOT / "js" / "app" / "version.js"
CHANGELOG = ROOT / "CHANGELOG.md"
NOTES = ROOT / "release-notes.md"
DOWNLOAD = """
---

**Download:** `napchat.zip` below – unpack it and double-click the
start file for Windows, macOS or Linux (needs Python 3). Guide: page
"Download & run locally" in napchat.
"""


def read_version():
    """The version from js/app/version.js, e.g. "1.0.0"."""
    text = VERSION_FILE.read_text(encoding="utf-8")
    found = re.search(r'VERSION = "(\d+\.\d+\.\d+)"', text)
    if not found:
        sys.exit("js/app/version.js: no VERSION like \"1.0.0\" found.")
    return found.group(1)


def changelog_part(version):
    """The CHANGELOG text under "## <version>", without the heading."""
    lines = CHANGELOG.read_text(encoding="utf-8").splitlines()
    start = next((i for i, line in enumerate(lines)
                  if re.match(rf"## {re.escape(version)}\b", line)), None)
    if start is None:
        sys.exit(f"CHANGELOG.md: no heading \"## {version}\". Rename "
                 "\"## Unreleased\" for the release.")
    end = next((i for i in range(start + 1, len(lines))
                if lines[i].startswith("## ")), len(lines))
    return "\n".join(lines[start + 1:end]).strip()


def main():
    """Check version, tag and CHANGELOG; write the notes."""
    version = read_version()
    if len(sys.argv) < 2:
        print(f"napchat version {version}")
        return
    tag = sys.argv[1]
    if tag != f"v{version}":
        sys.exit(f"Tag {tag!r} does not match js/app/version.js "
                 f"(expected v{version}).")
    NOTES.write_text(changelog_part(version) + "\n" + DOWNLOAD,
                     encoding="utf-8")
    print(f"Release v{version}: notes written to {NOTES.name}")


if __name__ == "__main__":
    main()
