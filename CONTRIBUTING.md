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
9. **Plain language for participants.** Everything young people read
   while they play (play screen, chat, avatar, stop / help, evaluation,
   role and character cards) is written in plain language:
   - at most 16 words per sentence, one idea per sentence;
   - everyday words; explain a hard word the first time;
   - speak to them directly ("you"), active, no passive;
   - numbers as digits, no abbreviations, no irony.
   `python3 tools/check_plain.py` checks the sentence length. Bots answer
   in plain language, too (creator: "Bots answer in plain language", on
   by default). Texts for facilitators may be longer, but keep them clear.

## Security problems

Please do not open a public issue for a security problem: see
[SECURITY.md](SECURITY.md) for how to report it privately.

## Before you send a change

```bash
python3 tools/build_css.py      # if you changed .scss files
python3 tools/build_preload.py  # if you added/removed a .js file
python3 tools/build_offline.py  # after any change (offline copy)
npm install --no-save playwright@1 axe-core@4  # once, for the test
node tests/smoke.cjs            # browser + accessibility test
python3 -m unittest discover -s tests  # proxy and serve.py tests
node --test tests/unit/*.test.mjs     # unit tests (no browser)
npm install --no-save eslint@9 @eslint/js@9 globals@17  # once
npx eslint .                    # common JavaScript mistakes
python3 tools/check_lines.py    # no line longer than 80
python3 tools/check_i18n.py     # all languages complete
python3 tools/check_plain.py    # short sentences for participants
```

Then open the page with `python3 tools/serve.py` and try it with the
keyboard only, in day and night look, with animations paused. The
automatic accessibility check (axe) finds many barriers, but not
all: trying it by hand stays part of every change.

New entries in `CHANGELOG.md` go under `## Unreleased` at the top
(add the heading if it is not there).

## Making a release

People download napchat from the latest release
(`releases/latest/download/napchat.zip`), so a release is a checked
state for workshops.

1. Choose the version (e.g. `1.1.0`) and write it into
   `js/app/version.js`.
2. In `CHANGELOG.md`, rename `## Unreleased` to `## 1.1.0 – …`.
3. Build the offline list last: `python3 tools/build_offline.py`
   (`sw.js` changes with every changed file, the version included).
4. Merge into `main` and wait until the checks are green.
5. Tag and push the tag:

   ```bash
   git tag v1.1.0
   git push origin v1.1.0
   ```

If the release changes the page "Download & run locally" or the
start files, let someone test it on a real Windows computer and a
real Mac first: [docs/en/real-computer-test.md](docs/en/real-computer-test.md)
(German: `docs/de/test-auf-echten-rechnern.md`). The guide draws the
system windows, so their wording is checked there.

The workflow `release.yml` checks that tag, version and CHANGELOG
match (`tools/prepare_release.py`), builds `napchat.zip` without
tests and design drafts (`export-ignore` in `.gitattributes`) and
publishes the release with the CHANGELOG part as its notes.

## AI-assisted contributions

AI tools may help, but a person checks and understands every change before
it is merged – the same rule as in jellyqda.
