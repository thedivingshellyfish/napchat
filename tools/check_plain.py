#!/usr/bin/env python3
"""Check that texts for participants use short sentences.

Plain language is napchat's standard for everything young people
read while they play: the play screen, chat, avatar builder, stop /
help, evaluation, and the role and character cards of the setups.
See CONTRIBUTING.md, "Plain language".

This tool checks one rule that a computer can check: at most
MAX_WORDS words per sentence. The other rules (common words, one
idea per sentence, "you" instead of passive) need a human reader.
Exit code 1 if a sentence is too long.

    python3 tools/check_plain.py
"""

from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
MAX_WORDS = 16
# UI texts that participants read (keys start with these).
FOR_PARTICIPANTS = ("play.", "chat.", "avatar.", "help.", "mood.",
                    "end.", "report.")
# Not sentences, or for the facilitator (error messages explain the
# setup in the creator).
SKIP = ("report.flatteryWords", "report.stopWords", "chat.error.")
LINE = re.compile(r"^- ([a-zA-Z0-9_.-]+): (.*)$")


def long_sentences(text):
    """Yield every sentence of the text with more than MAX_WORDS."""
    text = re.sub(r"\{[a-zA-Z]+\}", "X", text)
    for sentence in re.split(r"(?<=[.!?:;])\s+|\n+", text):
        if len(sentence.split()) > MAX_WORDS:
            yield sentence.strip()


def ui_texts(lang):
    """Yield (where, text) for the participants' UI texts."""
    path = CONTENT / lang / "ui.md"
    for line in path.read_text(encoding="utf-8").splitlines():
        match = LINE.match(line)
        if not match:
            continue
        key, text = match.groups()
        if key.startswith(FOR_PARTICIPANTS) and not key.startswith(SKIP):
            yield f"{lang}/ui.md {key}", text


def setup_texts(lang):
    """Yield (where, text) for role and card texts of the setups."""
    for path in sorted((CONTENT / lang / "setups").glob("*.json")):
        setup = json.loads(path.read_text(encoding="utf-8"))
        name = f"{lang}/setups/{path.name}"
        yield f"{name} role", setup.get("role", {}).get("text", "")
        for card in setup.get("cards", []):
            yield f"{name} {card.get('name', '?')}", \
                card.get("description", "")


def main():
    """Print every long sentence; exit 1 if there is one."""
    found = 0
    for lang in sorted(p.name for p in CONTENT.iterdir() if p.is_dir()):
        for where, text in [*ui_texts(lang), *setup_texts(lang)]:
            for sentence in long_sentences(text):
                found += 1
                print(f"{where}: {sentence}")
    print(f"{found} sentence(s) longer than {MAX_WORDS} words.")
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
