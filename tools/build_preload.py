#!/usr/bin/env python3
"""Write the list of JavaScript files into index.html (modulepreload).

Why? napchat has one function per file, so about 200 small files.
Without the list, the browser finds them one import after another
and the page appears only after a few seconds. With the list, it asks
for all of them at once at the start.

The list sits between the two marker comments in index.html. Run this
again after adding, removing or renaming a JavaScript file. The CI
checks that the list is up to date.
"""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"
START = "js/app/main.js"
BEGIN = "<!-- preload:start -->"
END = "<!-- preload:end -->"
# Static imports only: 'import x from "./a.js"', 'export ... from',
# 'import "./a.js"'. Files loaded later with import() are left out.
IMPORT = re.compile(
    r'^\s*(?:import|export)\b[^"\']*?from\s+["\'](\.[^"\']+)["\']'
    r'|^\s*import\s+["\'](\.[^"\']+)["\']', re.M)


def modules():
    """All files reachable from main.js by static imports, sorted."""
    seen, todo = set(), [START]
    while todo:
        path = todo.pop()
        if path in seen:
            continue
        seen.add(path)
        text = (ROOT / path).read_text(encoding="utf-8")
        for match in IMPORT.finditer(text):
            rel = match.group(1) or match.group(2)
            target = (ROOT / path).parent / rel
            todo.append(target.resolve().relative_to(ROOT).as_posix())
    return sorted(seen)


def main():
    """Replace the list between the markers."""
    html = INDEX.read_text(encoding="utf-8")
    links = "".join(
        f'  <link rel="modulepreload" href="{m}">\n' for m in modules())
    head, rest = html.split(BEGIN, 1)
    _, tail = rest.split(END, 1)
    INDEX.write_text(f"{head}{BEGIN}\n{links}  {END}{tail}",
                     encoding="utf-8")
    print(f"Listed {len(modules())} JavaScript files in index.html")


if __name__ == "__main__":
    main()
