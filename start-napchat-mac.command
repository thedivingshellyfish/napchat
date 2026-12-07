#!/bin/bash
# napchat on this Mac: double-click this file.
# The first time macOS may ask: right-click → Open → Open.
# If Python 3 is missing, macOS offers to install it (developer tools).
cd "$(dirname "$0")" || exit 1
python3 tools/serve.py --open
