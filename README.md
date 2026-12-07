# napc*h*at

> 🌐 **English** · [Deutsch](README.de.md)

**Playful workshops about chatbots, bias and diversity.**
napchat is a free media education tool. Young people chat with
chatbots as a fictional character, design cat avatars, write the rules
for their own bots – and find out whose view of the world AI repeats.
With a focus on diversity and intersectional perspectives.

- 🐱 runs in the browser, **tracks nothing**, works offline
- 🌍 English and German, all texts as Markdown
- ♿ built for **WCAG 2.2 AA** from the start
- 🔒 privacy-friendly AI: local models first (Ollama, LM Studio …),
  EU providers like Mistral AI as an option
- 📦 export and import of every workshop setup

## Status: round 3

| Part | Status |
| --- | --- |
| Start page, day/night look, meadow cats, meadow jellyfish that plays with the cats | ✅ ready |
| Ready-made methods: workshop day, "The Purr AI", "Three Bowls", "The Rainbow Basket" | ✅ ready |
| Pages: about, privacy, accessibility, credits | ✅ ready |
| Creator in 5 steps (quick start, role card, 1–10 cards with building blocks and preview, AI, share by file / link / QR poster) | ✅ ready |
| "Try it now": adjust background, own picture, card colours | ✅ ready |
| Play screen for groups, copy & paste of the bot instruction | ✅ ready |
| Page "Which AI?" (privacy guide) | ✅ ready |
| Avatar builder (fur, pattern, eyes, nose, 17 extras, drag + keys, faces) | ✅ ready |
| Optional design timer | ✅ ready |
| Built-in chat (local model / EU API / copy & paste), avatar reacts | ✅ ready |
| Save chat (Markdown) and avatar (SVG) | ✅ ready |
| Evaluation and A4 PDF (with group name, water / energy estimate) | ✅ ready |
| Ready-made setup "Three Bowls" for the method | ✅ ready |
| Avatar backgrounds, stop / help, x-ray view | ✅ ready |

## Try it

On GitHub Pages: *address follows once the repository is public.*

Locally (no internet needed):

```bash
python3 tools/serve.py
```

Then open <http://localhost:8000>. Tablets in the same network can open
`http://<this-computer>:8000`.

## How it is built

Plain HTML, CSS and JavaScript – no framework, no build step needed to
run it. Details: [docs/en/architecture.md](docs/en/architecture.md).

```text
index.html          the one page
content/en|de/      all texts (Markdown): ui.md, methods/, pages/
js/                 one function per file, grouped by topic
scss/  → css/       styles (css/main.css is built and committed)
tools/              Python helpers: serve, build CSS, checks
docs/en|de/         architecture, method review, accessibility
design/             source drawings (not loaded by the page)
```

## Develop

```bash
pip install libsass             # once, for the SCSS build
python3 tools/build_css.py      # SCSS → css/main.css
python3 tools/build_preload.py  # JS file list in index.html
node tests/smoke.cjs            # browser test (server running,
                                # npm install playwright once)
python3 tools/check_lines.py    # max. 80 characters per line
python3 tools/check_i18n.py     # all languages complete
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the house rules.

## Methods

1. **Build the perfect queer AI** – 4.5 h workshop day
2. **The Purr AI** – 45 min cat story game: the group becomes a
   chatbot, word by word (game idea: "Menschliche KI", JFF)
3. **Three Bowls** – 30–45 min, builds on the Purr AI: the same
   question with three different system prompts ("bowls")
4. **The Rainbow Basket** – 30–45 min, builds on the Purr AI: how
   false information appears even with a source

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
otherwise. Cat style inspired by
[musfirarusdi_ on Pixabay](https://pixabay.com/users/musfirarusdi_-28087559/);
all drawings are napchat's own SVG code.
