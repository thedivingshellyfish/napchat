# Contributing to napchat

Thank you for wanting to help! napchat follows a few simple rules.

## The house rules

1. **Keep it simple (KISS).** Plain HTML, CSS and JavaScript. No framework,
   no bundler. If something can be solved with less code, do that.
2. **Texts are Markdown.** Every text the page shows lives in `content/`.
   UI texts: `content/<lang>/ui.md`, one line `- key: text` per text.
3. **English first.** English is the system language. Add a new text in
   `content/en/` first, then in every other language.
4. **One function per file.** Each JavaScript file exports one function
   (or one small list of settings). The file name is the function name.
5. **Short lines.** Code lines have at most 80 characters.
6. **Comment everything.** Every file and function starts with a comment
   in plain language: what it does and why.
7. **Accessibility is not optional.** Keyboard, screen readers, contrast,
   motion: see `docs/en/accessibility-checklist.md`.
8. **Nothing tracks.** No external scripts, fonts, analytics or requests to
   other servers – except the AI connection the facilitator chooses.

## Before you send a change

```bash
python3 tools/build_css.py      # if you changed .scss files
python3 tools/build_preload.py  # if you added/removed a .js file
python3 tools/build_offline.py  # after any change (offline copy)
node tests/smoke.cjs            # browser test, see the file's top
python3 -m unittest discover -s tests  # proxy tests
python3 tools/check_lines.py    # no line longer than 80
python3 tools/check_i18n.py     # all languages complete
```

Then open the page with `python3 tools/serve.py` and try it with the
keyboard only, in day and night look, with animations paused.

## AI-assisted contributions

AI tools may help, but a person checks and understands every change before
it is merged – the same rule as in jellyqda.
