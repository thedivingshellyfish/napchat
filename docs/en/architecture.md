# Architecture

> 🌐 **English** · [Deutsch](../de/architektur.md)

napchat is **one HTML page** with plain JavaScript modules. No framework,
no bundler, no server code. This keeps it simple to read, to host on
GitHub Pages and to run offline.

## The big picture

```text
index.html ── loads css/main.css and js/app/main.js
   │
   ├── js/app/main.js        start: texts → look → decoration → page
   ├── js/i18n/              languages: load ui.md, translate, switch
   ├── js/router/            the part after "#" decides the page
   ├── js/views/             each page is one function returning HTML
   ├── js/markdown/          small, safe Markdown renderer
   ├── js/scene/             sky (clouds, stars), meadow (cats, jellyfish)
   ├── js/cat/               cat drawings as SVG, in parts
   ├── js/live/              live avatar: blink, look, pet, sleep
   ├── js/report/            evaluation: counts, footprint, print
   ├── js/theme/             day/night, pause animations
   └── js/util/              tiny helpers (storage, fetch, announce)
```

## Rules in the code

- **One function per file.** The file name is the function name.
  Lists of settings (e.g. `app/methods.js`) are also one file each.
- **Max. 80 characters per line**, checked by `tools/check_lines.py`.
- **Every file starts with a comment** in plain language.

## Pages and addresses

| Address | Shows | Function |
| --- | --- | --- |
| `#/` | start page | `views/viewHome.js` |
| `#/methods` | start page, jumps to methods | `views/viewHome.js` |
| `#/method/<id>` | one method | `views/viewMethod.js` |
| `#/method/<id>/<section>` | … and jumps to a section | |
| `#/page/<id>` | a text page | `views/viewPage.js` |
| `#/creator` | the creator | `creator/viewCreator.js` |
| `#/try` | play screen with look panel | `play/viewPlay.js` |
| `#/play` | play screen for groups | `play/viewPlay.js` |
| `#/play/<n>` | one character card (0–9) | `play/viewCard.js` |
| `#/load/<setup>` | load a shared setup | `play/viewLoad.js` |
| `#/preset/<id>` | load a ready-made setup | `play/viewPreset.js` |

Pages with forms or buttons return a `bind` function;
`router/renderRoute.js` calls it once the page is on screen.

Only ids listed in `app/methods.js` and `app/pages.js` can be loaded.

## Texts

- **UI texts:** `content/<lang>/ui.md`, one line `- key: text` each.
  `t("key")` returns the text in the current language, falling back to
  English, then to the key.
- **Long texts:** `content/<lang>/methods/*.md` and `pages/*.md`, with a
  small info block ("front matter") at the top. Methods also have
  `teaser`, `icon` and `color` for the gallery on the start page.
- A missing translation shows the English text with a short note.

## Safety of the Markdown renderer

All text is HTML-escaped first. Only a small set of formats becomes HTML
(headings, lists, tables, quotes, code, bold, italic, links). Links with
other schemes than http, https and mailto (e.g. `javascript:`) become
`#`. This matters because setups can be imported.

A second wall: `index.html` sets a Content Security Policy. Only
napchat's own script files run – no inline code, no `onclick`,
no `eval` – so even text that slipped through unescaped could not run.
Pictures only from napchat or `data:` (own background image).
`connect-src` stays open for http and https: the AI may live on the
laptop, in the Wi-Fi or at an EU provider. Inline style attributes are
allowed, because the drawings set their colours with them. New code
must not need inline scripts; the smoke test fails on every CSP
violation (it shows as a console error).

## Step-by-step guides in pages

Pages can hold a few extra blocks, written as `:::name … :::`
(`js/markdown/takeContainer.js`, nestable). They are for the trusted
pages in `content/`; their text is escaped like any other text.

- `:::guides` with several `:::guide <id> <icon> <label>`: tabs, one
  per system (`renderGuides.js`). `js/views/guessOs.js` preselects
  the visitor's system; the choice stays for the session.
- `:::guide`: every `### ` starts a step card in a gallery that moves
  sideways, with arrows, dots and "Step 2 of 6" (`renderGuide.js`,
  moved by `js/views/bindGuides.js`; still when motion is reduced).
- `:::window <title>`: a drawn dialog window (`renderMock.js`).
  `[[Button]]` is a drawn button, `[[!Button]]` the one to click,
  with a pointing hand (`renderInline.js`).
- `:::problem <title>`: a card that opens (`details`) with the cause
  and the fix (`renderProblem.js`).
- `:::cut <title>`: cards to cut out, one list item = one card with
  a dashed cut line (`renderCutCards.js`).
- `:::poster` (or `:::poster page`): a framed card to hang up; with
  `page` it fills a whole page on paper (`renderPoster.js`).
- `:::newpage` with `:::` right after it: on paper a new page starts
  here, e.g. a second sheet (`renderPageBreak.js`).
- A ```` ```terminal ```` code block looks like a terminal window.
When printing, all steps and problem cards are shown one below the
other. The print layout (`scss/_print.scss`): A4, page number at the
bottom right ("1 / 2", in Chrome, Edge and Safari), compact type,
light colour fields for headings and boxes; boxes, tables and cards
are not cut in half.

## Decoration and accessibility

- Sky and meadow are drawn by JavaScript. Pure decoration is
  `aria-hidden`; the clickable cats are real buttons with names.
- Day and night versions both exist in the page; CSS hides the one that
  doesn't fit (`.day-only`, `.night-only`). Hidden things can't be
  focused.
- `.motion-paused` on `<html>` stops all animations.

## Styles

`scss/main.scss` imports small partials (`_tokens`, `_header`, …).
`tools/build_css.py` builds `css/main.css`, which is committed so the
page runs without a build. All colours are CSS variables in
`_tokens.scss`, with a dark set for `[data-theme="dark"]`.

## Fast start

- One function per file means about 200 small JavaScript files. So
  the browser does not find them one after another,
  `tools/build_preload.py` lists them all in `index.html`
  (`modulepreload`); the CI checks that the list is up to date.
- `js/app/earlyStart.js` is a tiny classic script that runs before
  the first paint: it sets day/night, paused animations and the
  language from the saved choice, and hides the menu words until
  they are translated. No flash of a white page or English words.
- If the start still takes longer than half a second, the page says
  "napchat is waking up …".

## Storage

Only `localStorage`, keys prefixed with `napchat.` (see the privacy
page). Helpers: `util/storageGet.js`, `util/storageSet.js`.

## Setup (config)

A setup is one JSON object (`config/makeEmptyConfig.js`, schema
version `napchat: 1`). Everything that comes in – file, link, preset –
goes through `config/validateConfig.js`: only known fields, cut to a
maximum length, colours and backgrounds from fixed lists, pictures only
as checked `data:image/…` URLs, addresses only http/https. The API key
is never part of a setup. The method is fixed: `app/methods.js` lists
the one ready-made method.

## Avatar and chat (round 3)

- `js/avatar/` – data (`avatarParts.js`, `itemShapes.js`), drawing
  (`drawAvatar.js` reuses `js/cat/`), builder (`avatarStudio.js`,
  `bindStudio.js`, `bindDrag.js`), timer. Every drag also works with
  arrow keys and buttons (WCAG 2.5.7).
- `js/chat/` – `sendChat.js` is the one connector for the
  OpenAI-compatible format. In the chat it asks for the answer word
  by word (`stream: true`, read by `readStream.js`); an AI that sends
  it all at once works, too. The chat log is `aria-busy` while the
  answer grows, so screen readers read it once, when it is whole.
  "Stop the answer" (or Escape, or "Stop / help") aborts it through
  an AbortSignal; what came so far is kept and ends with " …". The
  chat asks for at most 400 tokens (`max_tokens`).
  `listModels.js` asks a server for its
  models (`/v1/models`); `guessMood.js` picks the avatar's face from
  word lists in `ui.md`.
- `js/live/` – makes an avatar alive (`makeAlive.js`): it breathes,
  blinks, looks at the pointer or the text box, thinks while the AI
  answers, shows the mood with a move, purrs when petted (a real
  button) and falls asleep after 45 s without input. The sitting cat
  (`cat/drawCatSit.js`) is built from groups with joints: tail, torso,
  head, two front legs with paws. `live/liveActs.js` lists the moves
  (jump, wave, knead, groom, yawn, wag, tilt, droop) plus the states
  lying and sleeping; each move is one CSS class `act-<id>`
  (`scss/_live.scss`). Everything stops with the pause button.
- The builder (`avatarStudio.js`) has four tabs (`studioTabs.js`,
  `bindTabs.js`): look (`studioForm.js`, colour dots in
  `dotSwatches.js`), extras, background (`bgPicker.js`) and moves.
  `drawBackground.js` draws the moving scenes behind the cat
  (`scss/_avatar-bg.scss`); `avatar.bg` is saved with the avatar.
- Chat safety and transparency: `chat/helpDialog.js` (stop / help,
  a `<dialog>` with the support services) and `chat/xrayBox.js` (the
  hidden bot instruction, folded away, in chat and evaluation).
- Avatars, chats and the API key live in `sessionStorage` only.

## Creator

- `creator/viewCreator.js` shows five steps (`creatorSteps.js`):
  start, role, cards, AI & settings, share. The list on the left
  (`creatorNav.js`, with a summary per step) and "Back / Next"
  (`stepPanel.js`) open one step at a time (`bindSteps.js`); all steps
  stay in one form, so saving reads every field.
- AI & settings: "Test the connection" (`bindAiTest.js`,
  `testConnection.js`) checks the address (room code for the proxy:
  `proxyLacksRoom.js`; https page and http address in the Wi-Fi:
  `blockedByPage.js`), asks for the models and sends one tiny chat.
  Errors come back as plain advice per AI (UI keys `test.*`); the
  model field then suggests the server's models (`<datalist>`).
  For a local AI on an https page, `needsLocalStart.js` shows the way
  to "Download & run locally".
  When napchat runs from the laptop (http), `findOllama.js` quietly
  asks the laptop's own addresses for Ollama (Wi-Fi address from
  `lan.json` first, then localhost, port 11434); `bindAiFind.js`
  offers "Use Ollama" (texts `find.*`). From https nothing is asked.
- Cards: colour dots, building blocks for the instruction
  (`promptSnippets.js`, texts in `ui.md`), "How the AI reads this
  card" (`buildSystemPrompt`), copy and remove (`bindCards.js`).
- Share: file, link, QR code (`bindQr.js`, `qrDialog.js`: big view
  and a one-page poster in print). An unchanged ready-made setup is
  shared as `#/preset/<id>` (`config/matchPreset.js`), which gives a
  small QR code.

## Evaluation and ready-made setups

- `js/report/` – the evaluation after the chat (setting
  "evaluation"). `chatStats.js` counts words, questions, flattery
  words and the most used words (word lists in `ui.md`, current
  language plus English). `footprint.js` holds the water and energy
  estimates per answer as a range, with sources; the page shows them
  as rough comparisons. Group name, checklist and notes stay in
  `sessionStorage`. "Print / PDF" uses the print CSS
  (`scss/_report.scss`), optionally with the chat.
- `content/<lang>/setups/<id>.json` – ready-made setups (role card,
  character cards, settings), listed in `app/setups.js`. They are
  normal napchat config files, checked by `validateConfig`. A setup
  is named like its method (e.g. `purr-bowls`): that method's card
  then offers it. Old names keep working (`SETUP_ALIASES`).

## Helpers in tools/

- `serve.py` – serve napchat from your own computer, without
  internet; tablets in the same network can open it. Listens on IPv4
  and IPv6 (so "localhost" works everywhere), prints the address for
  this computer and for tablets, opens the browser with `--open`.
  Answers `/lan.json` with the Wi-Fi address: `js/util/lanAddress.js`
  asks for it only when the page runs on localhost, and
  `shareLink` then puts this address into setup links and QR codes.
  The start files `start-napchat-windows.bat`, `…-mac.command` and
  `…-linux.sh` in the root run `serve.py --open` (double-click).
  `.gitattributes` keeps Windows line endings for the `.bat`, also
  in GitHub's ZIP download. Guide: page "Download & run locally"
  (`content/*/pages/local.md`).
- `lan_address.py` – the computer's Wi-Fi address (for `serve.py`
  and `proxy.py`).
- `proxy.py` – optional local proxy that keeps the API key on the
  facilitator's laptop. Passes on `POST /<room>/v1/chat/completions`
  only, with the right room code (random at the start or from
  `NAPCHAT_ROOM`), at most 64 KB, 10 chats per minute per device and
  30 in total. Tested in `tests/test_proxy.py`. Guide: page
  "Ollama in the school Wi-Fi" (`content/*/pages/school-network.md`).
- `build_offline.py` – writes the file list and a version (a
  fingerprint of all files) into `sw.js`, the service worker of the
  offline version. It asks the network first and falls back to its
  copy; only napchat's own files, never chats. Registered by
  `js/app/initOffline.js` on https and localhost; the app manifest
  is `manifest.webmanifest`.
- `build_css.py`, `build_preload.py`, `check_lines.py`,
  `check_i18n.py` – build and check (they also run in the CI).
- `prepare_release.py` – checks that tag, `js/app/version.js` and
  `CHANGELOG.md` match and writes the release notes; used by
  `.github/workflows/release.yml`, which builds `napchat.zip` for a
  tag `v…` (see CONTRIBUTING, "Making a release"). The footer shows
  the version.

## Tests

- `tests/smoke.cjs` walks the main paths in a real browser and runs
  axe-core (WCAG 2.2 A and AA) on the main pages in the day and the
  night look. axe is installed only for the test.
- `tests/test_proxy.py` tests the proxy with a pretend provider,
  `tests/test_serve.py` that serve.py serves only the page.
- `tests/unit/*.test.mjs` test small parts without a browser
  (`node --test`): setup check, safe links and Markdown, the stream
  reader, the short chat history and the API key per address.
