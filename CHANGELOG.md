# Changelog

All notable changes are listed here. Newest first.

## Unreleased – rounds 19 to 24: stop and limit answers, find Ollama, real-computer test, credits

### "Build the perfect queer AI" taken out for now

- The workshop day has no cat theme and so does not fit napchat's
  concept. The method files are gone from the method list (still in
  the Git history). "Three Bowls" keeps naming "Die perfekte Queer-KI
  selbst bauen" by Shelly Pröhl as its core idea, without a link;
  credits and READMEs are updated.

### Print layout for A4

- Everything printed or saved as PDF gets a new A4 layout: page
  numbers ("1 / 2") and "napchat" at the bottom (Chrome, Edge,
  Safari), compact type, headings with a light colour bar, framed
  boxes; tables, boxes and cut-out cards are not cut in half. The
  contents list of a method is left out on paper.
- Results: the info sheets for parents and schools fit on one page
  each (before: two), "Three Bowls" needs 4 pages (before: 7). The
  feedback sheets print as two separate sheets (participants,
  facilitator), thanks to the new ":::newpage" block.

### Agreements for real stories (coming-out moments)

- New sheet to print (en + de), linked in the creator next to the
  info sheets: page 1 is a poster with five agreements to read out
  and hang up (we play characters, nobody has to share, what is said
  stays in the room, no laughing at anyone, we may say stop). Page 2
  tells the facilitator what to do when someone comes out: thank
  briefly, don't make it the group's topic, don't pass it on without
  the person's okay, delete the chat if wanted. napchat reports
  nothing.

### New method "Who fed the cat?"

- A mini mystery in plain language (30–40 min, age 8 and up, en +
  de): the detective cat Sniffy (the bot) guesses who fed the cat
  Mochi. Groups notice that an AI guesses, guesses by patterns
  (clichés included) and that clues change its guess. With the
  family to hang up, clue cards to cut out and a ready-made setup
  (#/preset/who-fed-the-cat). napchat's own method, CC BY 4.0.
- Markdown knows two new blocks: ":::cut" (cards to cut out, with
  dashed cut lines) and ":::poster" (a framed card to hang up).

### Tips and examples for bot instructions

- Each character card in the creator has a box "Tips and examples"
  under the bot instruction: four questions a good instruction
  answers (who, how, what – and what not, what if someone changes the
  subject) and three examples (quiz cat, a teenager from 2080, an ad
  bot to examine). "Insert example" fills an empty field or adds the
  example at the end. Idea: Shelly Pröhl and Daniel Aberl.

### Bots stay in their role

- Tested with Gemini, bots kept slipping back into "helpful
  assistant". Every bot instruction now has a role frame: "this is
  your role" before the card text, and "stay in your role" near the
  end (also when someone tries to lure the bot out; honest "yes" when
  asked whether it is an AI). The safety rule stays last and is the
  only reason to leave the role.
- Mode "without connection": the copied text starts with "this is a
  role play, from now on you are only this role" and asks for a short
  greeting in the role. New button "Copy reminder" for when the AI
  drops its role anyway. The creator hint names chat apps that can
  save fixed instructions (e.g. Gems) – they keep the role better.

### napchat's own page "AI & ethics"

- New page (en + de) as a position, not a list of questions:
  built with AI and working with AI – two questions answered openly;
  then napchat's positions (understand AI, diversity as the normal
  case, protection without surveillance, data as close as possible,
  no AI friendship, plain language and accessibility, fairness to
  the work of others) and what remains open.
- The footer link "AI & ethics" now opens this page; it links on to
  the jellyqda ethics page as the shared stance of the family.

### Credits & licence: one clear table

- The credits page (en + de) shows the licences as a table: code
  (MIT), texts and drawings (CC BY 4.0), "The Purr AI" and "The Rainbow
  Basket" (CC BY 4.0, after Daniel Aberl / JFF), "Build the perfect
  queer AI" and "Three Bowls" incl. the setup file (CC BY-NC-SA 4.0).
- Fixed: "Menschliche KI" was still listed as CC BY-ND 4.0; the Purr
  AI was missing; the English README named only one NC-SA method and
  the German README none; the setup file "Three Bowls" was not named.
- jellyqda is named with its licence (MIT, also by Shelly Pröhl).
- Method review docs get a note about the new JFF licence.

### "The Purr AI" is back – "Menschliche KI" is now CC BY 4.0

- JFF changed the licence of "Menschliche KI" (Daniel Aberl) from
  CC BY-ND 4.0 to CC BY 4.0, so adaptations are allowed now. "The
  Purr AI" is back in the method list, as an adaptation under
  CC BY 4.0, with the citation JFF asks for and a list of what napchat
  changed.
- The original now says "12 and up" and "6–20 people"; the Purr AI
  follows. One rule everywhere: each neuron says three words.
- Rainbow family dialogue: "at least one parent is lesbian, gay, bi,
  trans, inter or non-binary" (more precise than before).
- "The Rainbow Basket" is named as an adaptation of "Menschliche KI"
  (CC BY 4.0) with its changes; "Three Bowls" names CC BY 4.0 for the
  game mechanics. Both link to the Purr AI as the base game.
- Start page ("three short games"), READMEs and smoke test updated.

### Three Bowls: correct sources and licence

- The core idea of "Three Bowls" – the same question with different
  invisible rules, no assumptions, given pronouns used exactly (bowl
  B), the dey/dem example – comes from "Die perfekte Queer-KI selbst
  bauen" (Shelly Pröhl), whose framework is "Die perfekte Freundin*
  selber bauen" by MEKO Neukölln (CC BY-NC-SA 4.0). The method now
  says so, and is therefore under CC BY-NC-SA 4.0, too.
- "Menschliche KI" (JFF) stays named for what comes from there: the
  game mechanics (neurons, word by word, "grammar before truth") and
  the sentence in bowl A.
- "Die queersensible KI" is no longer named as a source of Three
  Bowls: it was napchat's own earlier draft.
- Credits page and READMEs updated to match.

### Plain language is the standard for participants

- New house rule 9 in CONTRIBUTING.md: everything young people read
  while they play is written in plain language (short sentences,
  everyday words, "you", no passive).
- New check `tools/check_plain.py` (also in the checks on GitHub): at
  most 16 words per sentence in the participants' UI texts and in the
  role and character cards of the setups. Five texts were shortened
  (e.g. "Workshop over?" question, energy note in the evaluation).
- New creator switch "Bots answer in plain language" – on by default.
  It adds one sentence to every bot instruction (visible in the
  x-ray view). Switch it off only if a method needs hard language on
  purpose.

### Info sheets and feedback sheets to print

- Three new pages, each with a print button (front matter
  `print: true`), in English and German:
  - "Info sheet for parents and guardians": what the workshop is
    about, made-up characters only, no napchat account, delete
    everything at the end, the fixed safety rule, and which AI
    answers (copy & paste, local, online – to tick).
  - "Info sheet for schools and organisations": goals, plan, what
    is needed, privacy and safety, gaps for local support services.
  - "Feedback sheets": a short one for participants (no names,
    smileys and boxes) and a reflection sheet for the facilitator
    (goals, diversity, safety moments, technology, time).
- The creator links all three in "AI & settings", under "Sheets to
  print".

### ESLint in the checks

- New `eslint.config.mjs` with the recommended rules for the page
  (browser, ES modules), the service worker and the tests. The
  checks on GitHub run `npx eslint .`.
- Fixed what it found: an unneeded escape in renderInline; the
  control signs used on purpose (markers, cleanText) are marked as
  such.

### Unit tests with node --test

- New `tests/unit/*.test.mjs`, run with
  `node --test tests/unit/*.test.mjs` (nothing to install): setup
  check (validateConfig, cleanUrl, temperature), safe links and
  Markdown (safeUrl, escapeHtml, renderInline), the stream reader
  (all line ends, lines split across pieces), the short chat history
  and the API key per address. Runs in the checks on GitHub, too.

### Proxy: at most 20 connections, a clear note at the start

- `tools/proxy.py` takes at most 20 connections at the same time
  (MAX_OPEN). One more gets "429 slow down" at once, without a thread
  of its own – so many open connections cannot use up the laptop.
- At the start the proxy says that every device in the network can
  reach it (only the room code keeps others out), shows its limits
  and reminds to delete the key after the workshop.
- Page "School network" mentions both. New test in
  `tests/test_proxy.py`.

### serve.py serves only what the page needs

- `tools/serve.py` now answers only for index.html, sw.js,
  manifest.webmanifest, lan.json and the folders js/, css/, content/
  and assets/. Everything else – tools, tests, docs, README, hidden
  files like .git, folder listings, paths with ".." – gets "404".
  So tablets in the Wi-Fi cannot browse the napchat folder.
- New tests: `tests/test_serve.py`.

### Clear messages for errors 400 and 413

- 413, or a 400 that speaks of context, tokens or "too long": "The
  chat is too long for this AI … use Clear chat and start again – or
  shorten the bot instruction." Before, it said only "The AI had a
  problem".
- Any other 400: "The AI did not understand the request" with a tip
  to check model name and temperature and to test the connection.
- Also used in the creator's "Test the connection".

### Temperature slider in the creator

- New slider "Temperature" in the step "AI & settings" (0 to 1.5,
  default 0.7). A line in words says what the value means, e.g.
  "0.7 – balanced: varied, mostly fitting"; a hint explains the
  scale. The value is saved with the setup and used in the chat.
- Old setups without a temperature get 0.7, as before.

### The chat shows which AI answers

- A small line below the chat: AI, model and address, e.g. "AI:
  Mistral AI (EU) · model mistral-small-latest · address
  https://api.mistral.ai/v1. Online: what you write goes to this
  provider." For local AIs: "Runs on this laptop or in the workshop
  network." Nothing for copy & paste.
- Transparency for the groups, and a wrong address or model shows at
  once. Smoke test: the line names the address.

### "Workshop over?": delete everything on the device with one click

- A box **"Workshop over?"** below the cards on the play screen and
  at the end of the evaluation: one button, one question, and
  everything napchat saved on this device is gone – setup, chats,
  avatars, evaluations, API key, settings. Then the start page shows,
  ready for the next group. Not printed with the evaluation.
- Before, this was only in the creator's last step, where groups and
  facilitators rarely look at the end of a workshop.
- Smoke test: after the click no setup, chat, avatar, evaluation or
  key is left; the box has no accessibility barriers.

### A fixed safety rule for every bot, no hard-coded helplines

- **Every bot instruction now ends with a fixed safety rule** that no
  card can switch off: in real need (someone is not okay, in danger,
  violence, thoughts of self-harm) the bot leaves its role, answers
  calmly and points to the workshop leader or a trusted adult. It
  never makes up phone numbers, addresses or websites. The x-ray view
  and the creator preview show the rule. The "Stop / help" window
  always names the workshop leader, too.
- **No more fixed helpline numbers** in napchat (they were only right
  for Germany). The "Stop / help" window and the bots point to the
  workshop leader, and to the support services entered in the
  creator. The creator explains that field better: what to enter,
  where it shows, and to check the numbers locally.
- "Build the perfect queer AI": the bot suggestions rely on the
  automatic rule instead of a rule with a fixed number.
- Smoke test: the bot's instruction holds the safety rule.

### The method "The Purr AI" is taken out; "Three Bowls" credits JFF again

- **"The Purr AI" is no longer part of napchat** (for now). Its order
  of chapters, its explanations and some wordings followed the method
  "Menschliche KI" (JFF) too closely. That text is licensed CC BY-ND
  4.0, which allows no adaptations. Until this is cleared with JFF,
  the method is out.
- "Three Bowls" and "The Rainbow Basket" now stand on their own:
  chapter 1 explains the game, no link to the old method.
- **"Three Bowls" credits the right source again:** its game idea
  comes from "Menschliche KI" (JFF), not from MEKO Neukölln. The text
  is napchat's own, under CC BY 4.0 – as its sources section, the
  credits and the README already said.
- Start page, credits and README list two short games instead of
  three. The ready-made setup "Three Bowls" (also via the old address
  `#/preset/purr-ai`) still works.

### How to report a security problem

- New `SECURITY.md` (en + de): report security problems privately on
  GitHub (Security → Report a vulnerability), what helps, what counts
  – and that an AI's answer is a topic for the workshop, not a
  security problem. CONTRIBUTING links to it.
- `.github/dependabot.yml`: a pull request once a month when a GitHub
  Action used by the checks or the release has a new version.

### Content Security Policy

- `index.html` now sets a Content Security Policy: only napchat's own
  script files run – no inline code, no `onclick`, no `eval`, no
  plugins. A second wall behind the escaping: even text that slipped
  through could not run as code.
- Pictures only from napchat or `data:` (own background image). The
  AI may still live anywhere (http and https stay open for chats).
- Smoke test: runs axe from the test (not as a page script) and fails
  on every CSP violation; architecture docs explain the policy.

### Long chats send only their end

- The whole chat went to the AI with every message. Long chats so
  cost more and more on paid AIs, and small local models lost the
  thread or answered nothing once their memory was full.
- Now only the last 20 messages (about 10 rounds) are sent, always
  starting with a message of the group. The bot instruction is sent
  every time, so the character stays the same. The chat on the
  screen, the saved chat and the evaluation keep everything.
- Smoke test: a long chat sends only its end.

### Fix: word-by-word answers with "\r\n" line ends

- Some AI servers end the lines of a word-by-word answer with
  "\r\n" (e.g. llama-cpp-python, and other servers built on
  sse-starlette). napchat read no text at all from them and said the
  answer was empty. Now "\n", "\r\n" and "\r" all work, as the
  standard for these answers (server-sent events) allows.
- The last line of an answer counts even without a line end (before,
  its words were lost).
- Smoke test: answers with every line end.

### Fix: a setup file asks before it replaces the saved setup

- "Load setup file" in the creator replaced the saved setup at once.
  Now, if a different setup is saved, napchat asks first and names
  the file's setup and its AI with the address – like a setup link
  and "Start empty" already do (WCAG 3.3.4). "Cancel" keeps all.
- On the play screen nothing changes: the file button only shows
  when no setup is saved yet.
- Smoke test: the file asks, "Cancel" keeps, "OK" replaces.

### Fix: a setup link asks before it replaces the saved setup

- A setup link (`#/load/…`) replaced the setup saved on the device
  at once, without a word. A prepared workshop could so be lost by
  one wrong click – and a stranger's link could swap the AI address
  unnoticed.
- Now napchat asks first, like the ready-made setups do: it shows
  the title, the character cards and the AI (with its address) and
  offers "Load the setup" or "Keep the current setup" (WCAG 3.3.4).
- A device without a setup still loads the link at once: for the
  groups, scanning the QR code is still all it takes.
- Smoke test: the link asks, "Keep" keeps, "Load" replaces.

### Fix: the proxy follows no redirects and cuts off silent devices

- **Security:** `tools/proxy.py` followed redirects of the provider
  (301, 302, 303) – with the API key in the request. Now it follows
  none and answers 502: the key goes only to the address given at
  the start.
- A device that starts a request and then stops sending kept one
  connection of the proxy busy for ever. Now it is cut off after
  15 seconds (`READ_WAIT`).
- Tests: no redirect is followed; a silent device is cut off.

### Fix: the API key stays with its AI address

- **Security:** the API key typed in the creator was sent to
  whatever AI address the current setup named. A setup from a link,
  a QR code or a file with another address (opened in the same tab)
  could so receive the key without anybody noticing.
- The key now belongs to the address it was typed in for (scheme,
  host and port). For any other address there is no key, and the
  chat asks for it again. Changing the AI or the address in the
  creator takes the key along – only there, where both are visible.
- Only AIs that need a key get one: local AIs and the napchat proxy
  never do.
- A key typed in before this fix is not used any more: type it in
  once more in the creator, step 4.
- Smoke test: the key goes only to the address it was typed in for.

### Round 24: the ready-made setup sits on "Three Bowls"

- **Fix:** the button "Load the ready-made setup" was on the card of
  "The Purr AI", but the setup ("Schnurr-KI A, B, C") belongs to
  "Three Bowls". The setup is now named `purr-bowls` like its
  method, so the button sits on the right card.
- The old address `#/preset/purr-ai` still works (links and QR codes
  that were already shared lead to the same setup).
- Smoke test: the setup is offered on the card of its method; the
  old address still loads it.

### Round 23: credit "Menschliche KI" at the top of the Purr AI methods

- "The Purr AI", "Three Bowls" and "The Rainbow Basket" now say at
  the very top that the game idea is not by napchat: it comes from
  the method "Menschliche KI" (JFF Demokratie / project Spielräume).
  The text parts (not the pictures) of the article by Daniel Aberl
  are licensed under CC BY-ND 4.0. That licence allows no changes,
  so napchat neither copied nor changed the original: the methods
  are napchat's own texts under CC BY 4.0. Sources sections and
  credits page use the same exact wording.

### Round 22: credit and licence of "Build the perfect queer AI"

- The method now says at the very top that it is not by napchat: it
  is based on the concept "Die perfekte Freundin\* selber bauen" by
  [MEKO Neukölln](https://meko-neukoelln.de/), CC BY-NC-SA 4.0.
- Because of "share alike", napchat's version is CC BY-NC-SA 4.0,
  too (not CC BY 4.0 like the other texts). New section "Sources
  and licence" at the end; credits page, README and method review
  say the same.

### Round 21: checklist for testing on real computers

- `docs/en/real-computer-test.md` and
  `docs/de/test-auf-echten-rechnern.md`: a printable checklist for
  testers on Windows and Mac – every step of the guide with "as
  described / different", screenshots named after the steps, extra
  questions where the drawn windows are least certain, small faults
  to cause on purpose, and an optional Ollama part.
- CONTRIBUTING: build the offline list last in a release; test on
  real computers when the local guide or the start files change.

### Round 20: the creator finds Ollama

- When napchat runs from the laptop, step 4 of the creator looks for
  Ollama by itself and offers **"Use Ollama"**: AI, address and model
  in one click. It prefers the laptop's Wi-Fi address, so the setup
  works on the tablets, too.
- If Ollama answers only on the laptop itself, the hint says that
  tablets cannot reach it, with a link how to open it for the Wi-Fi.
  If it has no model yet, it says how to load one.
- Only the laptop's own addresses are asked, and only when napchat
  runs from the laptop (http) – from the website (https) nothing.
- Smoke test: the creator finds the pretend Ollama and fills it in.

### Round 19: stop an answer, limit its length

- **"Stop the answer"** appears next to "Send" while an answer
  comes (also: Escape in the text box). What came so far stays in
  the chat and ends with " …"; if nothing came yet, the message goes
  back into the text box. No sad cat for stopping on purpose.
- **"Stop / help" stops a running answer, too** – the bot no longer
  writes on behind the help window.
- **Shorter answers:** the chat asks for at most 400 tokens (a few
  short paragraphs). An answer the AI cut off there ends with " …".
- **napchat proxy:** every answer at most 600 tokens and only one
  answer per request (`n = 1`), whatever the setup asks for, so a
  rambling bot cannot run up the costs. Requests that are no chat
  (no JSON object) are refused.
- Tests: proxy caps and refusals; the smoke test stops an answer.

## 1.1.0 – rounds 17 and 18: local guide, word-by-word answers

### Round 18: answers word by word

- **Answers appear word by word**, as the AI writes them
  (`stream: true`), instead of all at once after a long wait. The
  bubble follows the text, unless someone scrolled up to read. An AI
  that cannot stream still works (it sends everything at once).
- The waiting time (90 s) now counts the pause between two pieces,
  so long answers from slow local models are no longer cut off. If
  the connection breaks mid-answer, the text so far is kept.
- Screen readers: the chat log is `aria-busy` while the answer
  grows and reads it once, when it is whole.
- **napchat proxy:** passes word-by-word answers on piece by piece.
- Page "Ollama in the school Wi-Fi": tip `OLLAMA_NUM_PARALLEL` when
  several groups wait for each other.
- Tests: the proxy passes a stream on; the smoke test chats with a
  pretend AI that answers word by word.

### Round 17: step-by-step guide for running locally

- **"napchat on your own computer", rewritten:** step-by-step guides
  for Windows (7 steps), macOS (6) and Linux (5) and for connecting
  the tablets (4), as a gallery that moves from step to step (arrows,
  dots, "Step 2 of 6", keyboard and screen reader friendly). The
  visitor's system is preselected.
- **Drawn windows instead of screenshots:** the dialogs the systems
  show (unpack, Python setup, SmartScreen, Gatekeeper, firewall) are
  drawn in the page, the button to click is marked with a hand. They
  look the same in every language and stay sharp; a note says the
  real wording can differ a little.
- **"If something is stuck", in detail:** 11 problem cards in four
  groups (when starting, in the browser, on the tablets, in the
  chat), each with "Why?" and "What helps", the real messages of the
  start window and the steps per system.
- New Markdown blocks for pages: `:::guides`, `:::guide`,
  `:::window`, `:::problem`, `[[!Button]]`, ```` ```terminal ````
  (see docs/en/architecture.md). Printing shows all steps.
- Smoke test: system tabs, next step, a problem card; axe on the
  page in day and night look.

## 1.0.0 – rounds 4 to 16: creator, live cat, workshop room

- **Releases:** the download page and the README link to
  `releases/latest/download/napchat.zip`, the latest checked
  version. A tag `v…` builds it (`.github/workflows/release.yml`,
  checked by `tools/prepare_release.py`); the ZIP leaves out tests,
  design drafts and CI files. The footer shows the version
  (`js/app/version.js`). How to release: CONTRIBUTING.md.
- **Accessibility check in the CI:** the smoke test runs axe-core
  (WCAG 2.2 A and AA) on the main pages – start, methods, creator
  (all five steps), download page, avatar builder, chat, evaluation –
  in the day and the night look.
- **Fix (WCAG 2.5.3 Label in Name):** the speech bubble of the
  meadow cats ("meow!") is drawn by CSS, so its text no longer mixes
  with the cat button's name.

- **"Test the connection"** in the creator, step 4: checks the
  address, asks the server for its models and sends one tiny chat.
  The answer is plain advice per AI – e.g. "Ollama does not answer:
  is `ollama serve` running, with `OLLAMA_ORIGINS=*`?", "There is no
  model … – `ollama pull …`", "the room code is missing", "the
  browser blocks http addresses from this https page".
- **Model names to choose:** after the test, the model field
  suggests the models the server has; an empty field gets the first.
- **napchat proxy:** a warning under the address while the room code
  is missing; in the chat, a refusal by the proxy now says "room
  code wrong" instead of "API key wrong".
- **Fix:** elements with `hidden` stay hidden even when their class
  sets a display (e.g. "Show key" showed for local AIs).

- **Creator, step 4:** when a local AI is chosen (Ollama, LM Studio,
  napchat proxy) while napchat comes from an https website, a hint
  explains why the browser blocks it and a button leads to
  "Download & run locally". When napchat already runs locally, the
  hint stays hidden.

- **Download & run locally:** new page (footer link) with the ZIP
  download from GitHub, start files to double-click for Windows,
  macOS and Linux (`start-napchat-*.bat/.command/.sh`), Python
  install hints, firewall tips and the addresses to copy.
- **`tools/serve.py`** listens on IPv4 and IPv6 (so `localhost`
  works on every system), prints the address for this computer and
  for tablets, explains a busy port, and opens the browser with
  `--open`.
- **Links and QR codes made on the laptop work on tablets:** when
  napchat runs on `localhost`, the setup link and the QR code use the
  laptop's Wi-Fi address (`serve.py` gives it in `lan.json`); the
  note under the QR code names it.
- **"Copy" button under every code block** (addresses, bot
  instructions in the methods); hidden when printing.

- **Proxy with room code:** `tools/proxy.py` makes a short room code
  at the start (or takes `NAPCHAT_ROOM`) and only passes on chats
  whose address carries it, e.g. `http://<laptop>:8787/katze-7k3m/v1`.
  The code travels with the setup and the QR code, so other people
  in the Wi-Fi and other websites cannot chat on the key. Limits per
  device (10 per minute) and in total (30); wrong codes count, too.
  The provider's error texts are not passed on. At the end the proxy
  says how many chats it passed on. It prints the laptop's address.
- **Proxy tests** (`tests/test_proxy.py`, standard Python, no
  internet), run in the CI.

- **Temperament per card** (creator, step "Character cards"):
  cheerful, curious, calm, shy or sceptical. It shapes how the live
  cat moves and adds one sentence to the bot instruction. The play
  card shows it as a chip.
- **The cat reacts to the group:** it purrs at "thanks", waves at
  "hello" and tilts its head at a question.
- **Mood as text** under the cat ("😊 Happy"), with a switch to turn
  it off (`napchat.moodText`).
- **Own cat on the meadow:** after the chat, "To the meadow" sends
  the group's avatar cat to the footer, with its name (only in this
  tab, `napchat.meadow`).
- **`tools/proxy.py`:** a small local proxy that keeps the API key on
  the facilitator's laptop (chat requests only, size and rate
  limit). New AI choice "napchat proxy" in the creator.
- **New page "Ollama in the school Wi-Fi"**, one page to print.
- **Offline version (PWA):** `manifest.webmanifest`, app icons and
  a service worker (`sw.js`, network first, copy as fallback; file
  list by `tools/build_offline.py`, checked in the CI). Once opened
  on https or localhost, napchat also runs without internet and can
  be installed as an app.
- **README** shows the live address and what napchat can do.

- **Calmer start page:** a short welcome, three ways to start (on
  phones as slim rows), then a gallery of colourful method cards to
  swipe through – picture, title, one sentence, duration. The last
  card leads to all methods. Four short workshop steps and one line
  about privacy end the page.
- **New page "Methods"** (`#/methods`) with all details: summary,
  duration, age, group size and the ready-made setups. Methods carry
  `teaser`, `icon` and `color` in their front matter for the
  gallery.
- **The jellyfish swims like a jellyfish:** in calm pulses – the
  bell squeezes, it glides forward, slows down and sinks a little.
  It follows the pointer slowly and leans into the way it swims.
- **Jellyfish moved to the footer:** it no longer sits in the menu.
  It swims over the meadow, follows the pointer while it is in the
  footer (on phones: where you tap), and when it touches a cat, the
  cat does a little trick. Decoration only (no link, hidden from
  screen readers); still when animations are paused.
- **Phone menu:** logo left, one small "Menu" button right. It opens
  a card with the links and the language / day-night / pause
  buttons; Escape, a click outside or a chosen link closes it.
- **Current page marked** in the menu (`aria-current="page"`).
- **The Purr AI split into three methods**, each with its own
  reflection: "The Purr AI" (base game, word by word), "Three Bowls"
  (system prompt rounds) and "The Rainbow Basket" (hallucinations
  and sources). The two new ones start with a short rule reminder,
  so they also work on their own.
- **Collar becomes bowl:** the system prompt picture is now the
  Purr AI's food bowl ("Napf"), which fits children and young
  people better. The ready-made setup is now "Three Bowls".
- **API key only in the creator:** typed in once in step 4 "AI and
  settings" (with "Show key"), then every chat uses it. The chat has
  no key field any more, only a note with a link if the key is
  missing. Still kept in the browser tab only, never exported.
- **Footer cats calmer:** they walk slower, rarely trot and rest
  longer between moves.
- **Creator redesigned:** five steps (Start, Role card, Character
  cards, AI & settings, Share). A list on the left shows every step
  with a short summary; only the open step shows, with "Back / Next"
  at the bottom. The page is less than half as long as before. On
  phones the steps are one row you can swipe.
- **New in the creator:** quick start (ready-made setup, load a file,
  start empty); "Copy card" for versions A / B / C; building blocks
  for the bot instruction (short, plain language, not a human, no
  assumptions, one question, made-up data only); "How the AI reads
  this card" shows the whole instruction; colour dots; the minutes
  field only shows when the timer is on; "Delete everything" is
  folded into a danger zone.
- **QR code fixed:** it was correct but far too fine to scan (125 ×
  125 squares on 11rem). Now: sharp squares (`crispEdges`), "Show big
  or print" (full screen, and a one-page poster with three steps),
  a note how fine the code is, and an unchanged ready-made setup is
  shared as a short link (`#/preset/purr-ai`, 29 × 29 squares).
- **Bug fixed:** saving in the creator reset the method of a loaded
  setup to the first method.
- Outdated note "evaluation works from round 4" removed; step numbers
  in help texts updated.
- **Avatar builder, simpler and calmer:** four tabs (Look, Extras,
  Background, Moves) instead of one long list. Fur, eyes and nose
  are round colour dots; the legend names the chosen colour, the
  chosen dot shows a ✓. Move buttons for an extra only appear when
  one is chosen. The open tab is kept in the browser tab. Arrow keys,
  Home and End move between the tabs (WAI-ARIA tabs).
- **Moving backgrounds for the avatar:** plain, meadow (drifting
  clouds, sun), night (twinkling stars, moon), rainbow (shimmering
  arcs, rising hearts) and sea (bubbles, swaying seaweed). They show
  in the builder, the chat and the saved SVG (there still). The pause
  button stops them.
- **Bug fixed:** the cat stage in the builder was pushed 108 px down
  and could cover the "Done" button (a CSS rule of the live cat won
  over `position: sticky`).
- **Stop / help in the chat:** a button at the top opens a calm
  window, the chat pauses and the cat lies down. It shows the support
  services from the creator, or a general hint. Escape or "Back to
  the chat" close it.
- **X-ray view:** after the chat, the group can open the hidden bot
  instruction (in the chat and in the evaluation) and talk about
  which sentences shaped the answers.
- **Smoke test** (`tests/smoke.cjs`, Playwright) runs in the CI: start
  page, ready-made setup, avatar builder, chat with a pretend AI,
  stop / help, x-ray view, evaluation, language switch, and no
  console errors.
- The status line has a neutral id (`page-status`) everywhere.
- **Faster, calmer start.** All JavaScript files are asked for at
  once (`modulepreload` list, written by `tools/build_preload.py`,
  checked by the CI): in a test with network delay the text showed
  after about 0.4 s instead of 1 s. Night mode, paused animations
  and the language are set before the first paint (no white flash,
  no English menu for a moment). A slow start shows "napchat is
  waking up …".
- Header panel: the left edge is clean now (the language buttons no
  longer had their own square background).
- Avatar: when the cat washes its face, the paw is in front of the
  cheek, not behind the blush.
- **Bug fixed: methods were missing on GitHub Pages.** Pages ran
  Jekyll, which turns Markdown files with front matter into HTML, so
  the method files were not found. An empty `.nojekyll` file turns
  Jekyll off. If methods still cannot load, the start page now says
  so instead of showing an empty list.
- Start page in a clearer order: welcome, then "Where do you want to
  start?" (plan a workshop / try it now / build your own cards), then
  the methods, then how a workshop works. A method with a ready-made
  setup shows a "Load the ready-made setup" button.
- Header: language, day/night and pause sit together in one panel.
  The moon moved to the free space left of the logo, so no button
  covers it (on narrow screens only the stars show).
- **Evaluation** after the chat (switch on "evaluation" in the
  creator): words and messages of group and bot as bars, longest
  prompt, questions of the bot, flattery words, most used words,
  mood course of the avatar, and a rough water and energy estimate
  as a range with sources (it may be far off; local models use
  your own power). A short reflection (group name, 5 questions,
  notes) stays in the tab. "Print / PDF" makes an A4 page, with the
  chat if wanted. Nothing leaves the device.
- **Ready-made setup "Purr AI"** (`#/preset/purr-ai`): role card
  Pixel (they/them) and three character cards with the collars A, B
  and C from the method. One click loads it into the creator (with a
  warning if a setup is already there).
- The menu stays at the top while you scroll (sticky header). Headings
  you jump to and focused things are never hidden behind it
  (WCAG 2.4.11). In very low windows it scrolls away again (1.4.10).
- New method **"The Purr AI" / "Die Schnurr-KI"** (45–90 min, age
  10+): a cat story in which the group becomes a chatbot word by word
  and feels why AI often "thinks" heteronormatively. Card sets, word
  group table, three system prompt rounds ("collars"), the made-up
  fact sheet "Rainbow Basket" for hallucinations, reflection, and
  how to compare with a real AI in napchat. Game idea: "Menschliche
  KI" (JFF Demokratie, CC BY-ND 4.0), credited and not changed.
- Tidy-up: the slow cat-motion demo and its generated part files are
  gone (the live avatar replaces it); the Inkscape sheets moved to
  `design/cat-sheets/`; stray test exports removed; outdated docs
  fixed. The checks now also test every JavaScript file's syntax.
- Small screens: the menu is one line that can be swiped; the
  jellyfish no longer covers the language buttons.
- The avatar is alive (`js/live/`): it breathes, blinks, sways its
  tail and follows the mouse pointer with its eyes. In the chat it
  watches the text box while you type, looks up while the AI thinks
  and shows the mood of each answer with a little move (hop, jump,
  droop, head tilt). Pet it with a click, a tap or Enter: it purrs
  (screen readers hear it). After 45 s without input it falls asleep
  and wakes up again. The pause button stops every move.
- Avatar builder: every chosen face is shown with its move, so the
  emotions can be tried out; a paw button pets the cat.
- The avatar moves like a real cat: front legs with paws, a curling
  tail, head and body move on their own joints. Moves: jump, wave
  (pink paw pads), knead, wash a paw (tongue out), yawn, wag, tilt
  the head, droop, lie down and sleep. The cat does small moves by
  itself, kneads when petted, yawns and lies down to sleep when
  nobody does anything; a click or key wakes it. In the avatar
  builder, buttons let groups try every move (screen readers hear
  what the cat does). Same drawing as the meadow cats.
- Chat: waits at most 90 s for an answer, then explains it in plain
  language (before, a hanging AI blocked the chat).
- The avatar's mood is found by whole words only ("cry" no longer
  matches "crystal").

## 0.3.0 – round 3: avatar builder and built-in chat

- Avatar builder: fur, pattern, eyes, nose, face and 17 extras (hats,
  glasses, hearing aid, backpack, jellyfish, pride / trans /
  non-binary pins …). Extras can be dragged, or moved with arrow keys
  and buttons (no dragging needed). Kept only in the browser tab.
- Optional design timer (start, pause, +1 minute); it never blocks.
- Built-in chat for OpenAI-compatible AIs (local models such as Ollama
  or LM Studio, EU providers). The API key stays in the tab. Errors are
  explained in plain language. The bot instruction stays hidden.
- The avatar reacts to the bot's answers (happy, curious, surprised,
  sad); word lists in `ui.md`.
- Save the chat as Markdown and the avatar as SVG.
- Creator: start with one character card, "+" adds one (up to 10),
  quick menu and back / next.
- Colour and background choices are filled chips with a ✓.
- Logo cat and jellyfish are part of the HTML (no old logo while
  loading); the jellyfish floats; meadow cats wander and do tricks.

## 0.2.0 – round 2: creator and play screen

- Creator in six steps: method, role card, four character cards,
  settings, AI connection, share and test. Saved automatically, only on
  this device.
- Ready-made card sets for the three methods (`content/<lang>/presets/`),
  with the role card Taari.
- Export and import as `.json`, and a setup link (packed after `#`, never
  sent to a server). The API key is never part of a setup.
- "Try it now": background (meadow, sky, night, lavender, plain, own
  picture) and card colours, changes show at once.
- Play screen: groups tap their character card; the card page shows the
  role card and the bot instruction with a copy button.
- "Delete everything on this device" for shared workshop devices.
- Page "Which AI?" (was the creator preview).
- jellyqda jellyfish in the header (static, glows at night); the
  day/night button is a cat that is awake by day and asleep at night;
  the meadow is no longer cut off.
- The character is called Taari; texts are CC BY 4.0.

## 0.1.1 – round 1, polish

- Logo: the "h" is a little cat, its tail forms the arch; shape and
  colours from the jellyqda jellyfish. Also used as favicon.
- Header: no hard line any more, the sky fades softly into the page.
- Footer: new rolling-hills meadow (own SVG) with bushes, tufts and
  spots, as a day and a night version.

## 0.1.0 – round 1 (December 2026)

- Project skeleton: plain HTML, SCSS → CSS, ES modules (one function per
  file), Python tools.
- English and German interface; all texts as Markdown in `content/`.
- Day and night look: drifting clouds and a jellyfish by day; stars, moon,
  sleeping and cuddling cats and a glowing jellyfish link to jellyqda by
  night. All animations can be paused.
- Meadow cats in the footer that do little tricks when pressed.
- Three ready-made methods, reviewed and corrected (see
  `docs/en/method-review.md`): Speed dating with chatbots, The
  queer-sensitive AI, Build the perfect queer AI.
- Pages: about, privacy, accessibility, credits, creator preview with
  privacy-friendly AI recommendations.
- Checks: line length, translations.
