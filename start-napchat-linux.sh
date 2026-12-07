#!/bin/sh
# napchat on this computer (Ubuntu, Pop!_OS, …).
# Right-click → "Run as a Program", or in a terminal:
#   ./start-napchat-linux.sh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is missing: sudo apt install python3"
  exit 1
fi
python3 tools/serve.py --open
