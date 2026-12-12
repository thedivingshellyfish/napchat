# napc*h*at

> 🌐 **English** · [Deutsch](README.de.md)

**Playful workshops about chatbots, bias and diversity.**
napchat is a free media education tool. Young people chat with
chatbots as a fictional character, design cat avatars, write the rules
for their own bots – and find out whose view of the world AI repeats.
With a focus on diversity and intersectional perspectives.

- 🐱 runs in the browser, **tracks nothing**, works offline once
  opened (installable app) or started locally
- 🌍 English and German, all texts as Markdown
- ♿ built for **WCAG 2.2 AA** from the start
- 🔒 privacy-friendly AI: local models first (Ollama, LM Studio …),
  EU providers like Mistral AI as an option
- 📦 export and import of every workshop setup

👉 **Try it:** <https://thedivingshellyfish.github.io/napchat/>

## What napchat can do

| Area | What there is |
| --- | --- |
| Start page | Three ways to start, a card gallery of the methods, day/night look, a meadow with cats and a jellyfish that plays with them |
| Menu | One row on desktop, a small "Menu" button on phones; current page marked |
| Methods | Workshop day "Build the perfect queer AI", "The Purr AI", "Three Bowls", "The Rainbow Basket", "Who fed the cat?" – read, download, print |
| Creator | 5 steps: quick start, role card, 1–10 character cards with building blocks, temperament and preview, AI and settings (API key only here), share by file / link / QR poster |
| Play | Avatar builder (fur, pattern, eyes, nose, 17 extras, moving backgrounds), chat with a local model / EU API / copy & paste, stop / help, x-ray view, optional timer |
| Live cat | Its temperament shapes how it moves; it reacts to the group (purrs at "thanks", waves at "hello"); its mood as text ("😊 happy", can be switched off); after the chat it may move to the meadow in the footer |
| Workshop room | Download as ZIP with start files for Windows, macOS and Linux, offline version (PWA, installable), `tools/proxy.py` keeps the API key on the facilitator's laptop, guide "Ollama in the school Wi-Fi" |
| Evaluation | A mirror, not a grade; A4 PDF with group name and water / energy estimate; save chat (Markdown) and avatar (SVG) |
| Pages | About, Download & run locally, Which AI?, Ollama in the school Wi-Fi, privacy, accessibility, credits |
| Quality | CI checks: accessibility (axe, WCAG 2.2 AA, day and night), line length, translations, JavaScript, offline file list, browser test of the main paths |

### Ideas for later

- Compare mode: two cards, the same question, answers side by side

## Run it locally

👉 **[Download napchat as a ZIP](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)**
(latest checked version, see [releases](https://github.com/thedivingshellyfish/napchat/releases)),
unpack it and double-click the start file:
`start-napchat-windows.bat`, `start-napchat-mac.command` or
`start-napchat-linux.sh`. Only needs Python 3. Or in a terminal:

```bash
python3 tools/serve.py --open
```

The window shows both addresses: <http://localhost:8000> for this
computer and `http://<wi-fi-address>:8000` for tablets. Setup links
and QR codes then use the Wi-Fi address by themselves. Guide for
Windows, macOS and Linux: page "Download & run locally"
(`content/en/pages/local.md`).

## How it is built

Plain HTML, CSS and JavaScript – no framework, no build step needed to
run it. Details: [docs/en/architecture.md](docs/en/architecture.md).

```text
index.html          the one page
content/en|de/      all texts (Markdown): ui.md, methods/, pages/
js/                 one function per file, grouped by topic
scss/  → css/       styles (css/main.css is built and committed)
tools/              Python helpers: serve, build CSS, checks
docs/en|de/         architecture, method review, accessibility,
                    test on real computers
design/             source drawings (not loaded by the page)
```

## Develop

```bash
pip install libsass             # once, for the SCSS build
python3 tools/build_css.py      # SCSS → css/main.css
python3 tools/build_preload.py  # JS file list in index.html
python3 tools/build_offline.py  # file list for the offline version
node tests/smoke.cjs            # browser test (server running,
                                # npm install playwright once)
node --test tests/unit/*.test.mjs  # unit tests, nothing to install
python3 tools/check_lines.py    # max. 80 characters per line
python3 tools/check_i18n.py     # all languages complete
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the house rules.

## Methods

1. **Build the perfect queer AI** – 4.5 h workshop day
2. **The Purr AI** – 45 min cat story game: the group becomes a
   chatbot, word by word (adapted from "Menschliche KI" by Daniel
   Aberl, JFF, CC BY 4.0)
3. **Three Bowls** – 30–45 min cat story: the group becomes the Purr
   AI, word by word, and plays the same question with three different
   system prompts ("bowls") (based on "Build the perfect queer AI"
   and MEKO Neukölln, CC BY-NC-SA 4.0; game mechanics: "Menschliche
   KI", JFF)
4. **The Rainbow Basket** – 30–45 min cat story: how false
   information appears even with a source
5. **Who fed the cat?** – 30–40 min mini mystery from age 8: an AI
   guesses, by patterns, and clues change its guess

What we changed compared to the drafts and why:
[docs/en/method-review.md](docs/en/method-review.md).

## Legal, privacy, ethics

napchat is part of the [jellyqda](https://github.com/thedivingshellyfish/jellyqda)
family and shares its
[imprint](https://thedivingshellyfish.github.io/jellyqda/impressum/) and
[AI & ethics](https://thedivingshellyfish.github.io/jellyqda/ethics/)
pages. napchat's own privacy page explains what is stored on the device.

## Licence

Code: [MIT](LICENSE). Texts and drawings: CC BY 4.0, unless stated
otherwise. "The Purr AI" and "The Rainbow Basket" are adaptations of
"Menschliche KI" by Daniel Aberl (JFF, CC BY 4.0), also CC BY 4.0.
Exception: "Build the perfect queer AI" and "Three Bowls"
(`content/*/methods/build-your-bot.md`, `purr-bowls.md`,
`content/*/setups/purr-bowls.json`) are based on a concept by
[MEKO Neukölln](https://meko-neukoelln.de/) and are CC BY-NC-SA 4.0.
Details: page "Credits & licence". Cat style inspired by
[musfirarusdi_ on Pixabay](https://pixabay.com/users/musfirarusdi_-28087559/);
all drawings are napchat's own SVG code.
