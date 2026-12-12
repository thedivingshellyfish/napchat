// ---------------------------------------------------------------
// Smoke test: walks the main paths of napchat in a real browser.
//
//   python3 tools/serve.py &      (in another window)
//   node tests/smoke.cjs
//   (needs: npm install --no-save playwright@1 axe-core@4)
//
// It checks: start page with methods, footer jellyfish, phone
// menu, the ready-made setup, the creator (steps, building blocks,
// temperament, QR code, copy a card, find Ollama, test the AI
// connection), the page "Download & run locally" (copy button,
// ZIP of the latest release, step-by-step guides, problem cards),
// the version in the footer, the avatar builder
// (tabs, scene), the chat with a pretend AI (no network: the answer
// is made up here, word by word), mood as text, the cat on the
// meadow, stop / help, x-ray view, evaluation, language switch,
// the offline version – and that no errors show up in the browser
// console.
// Accessibility: axe-core checks the main pages against WCAG 2.2 A
// and AA, in the day and the night look. axe runs only here in the
// test; the page itself never loads it.
// Exit code 1 if anything fails.
// Optional: BASE=http://localhost:8000/ SHOTS=folder node tests/...
// ---------------------------------------------------------------
const { chromium } = require("playwright");

const AXE = require.resolve("axe-core/axe.min.js");
const AXE_SOURCE = require("fs").readFileSync(AXE, "utf8");
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
/** Everything axe found, e.g. "chat (dark): color-contrast – .x". */
const barriers = [];

const BASE = process.env.BASE || "http://localhost:8000/";
const SHOTS = process.env.SHOTS || "";
const ANSWER = "Wie schön, dass du da bist! Was magst du am liebsten?";

/** Stop with a clear message if a check fails. */
function check(ok, what) {
  if (!ok) throw new Error(`FAILED: ${what}`);
  console.log(`ok – ${what}`);
}

/**
 * Check the page as it is now with axe, in the day and night look,
 * and note every barrier. Ends in the day look.
 */
async function a11y(page, name) {
  for (const theme of ["dark", "light"]) {
    await page.evaluate((look) => {
      if (document.documentElement.dataset.theme !== look) {
        document.getElementById("theme-toggle").click();
      }
    }, theme);
    // Let colour transitions end before contrast is measured.
    await page.waitForTimeout(400);
    if (!(await page.evaluate(() => Boolean(window.axe)))) {
      // Run axe from the test, not as a <script> on the page: the
      // page's Content Security Policy allows only its own scripts.
      await page.evaluate(AXE_SOURCE);
    }
    const result = await page.evaluate((tags) =>
      window.axe.run(document, { runOnly: tags }), WCAG);
    for (const v of result.violations) {
      const where = v.nodes.map((n) => n.target.join(" ")).join(", ");
      barriers.push(`${name} (${theme}): ${v.id} – ${where}`);
    }
  }
}

/**
 * The pretend AI: answers every chat request at once – word by word
 * (as a stream, in pieces) when napchat asks for that. A message
 * with "SLOW" waits 5 s before the answer (to test "Stop").
 */
/** The max_tokens of the last chat (napchat limits the answer). */
let seenMaxTokens = 0;
/** The temperature of the last chat (set in the creator). */
let seenTemperature = -1;

async function fakeAi(route) {
  const cors = { "access-control-allow-origin": "*",
    "access-control-allow-headers": "*" };
  if (route.request().method() === "OPTIONS") {
    return route.fulfill({ status: 204, headers: cors });
  }
  const chat = route.request().postDataJSON();
  if (chat?.max_tokens) seenMaxTokens = chat.max_tokens;
  if (chat?.max_tokens) seenTemperature = chat.temperature;
  const last = JSON.stringify(chat?.messages?.at(-1));
  // "LONG": the model cannot read that much (as many providers say).
  if (last.includes("LONG")) {
    return route.fulfill({ status: 400, headers: cors,
      contentType: "application/json", body: JSON.stringify({ error: {
        message: "maximum context length is 8192 tokens" } }) });
  }
  if (last.includes("SLOW")) {
    await new Promise((done) => setTimeout(done, 5000));
    // The page stopped waiting already: nobody takes the answer.
    return route.abort().catch(() => {});
  }
  if (chat?.stream) {
    const pieces = ANSWER.match(/\S+\s*/g).map((word) => "data: " +
      JSON.stringify({ choices: [{ delta: { content: word } }] }));
    return route.fulfill({ status: 200, headers: cors,
      contentType: "text/event-stream",
      body: [...pieces, "data: [DONE]"].join("\n\n") + "\n\n" });
  }
  return route.fulfill({ status: 200, headers: cors,
    contentType: "application/json",
    body: JSON.stringify({ choices: [{ message: {
      role: "assistant", content: ANSWER } }] }) });
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280,
    height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // The browser itself logs the pretend AI's planned "400" (LONG).
  page.on("console", (m) => m.type() === "error" &&
    !/status of 400/.test(m.text()) && errors.push(m.text()));
  await page.route("**/chat/completions", fakeAi);
  // The pretend AI's list of models (creator: "Test the connection").
  await page.route("**/v1/models", (route) => route.fulfill({
    status: 200, contentType: "application/json",
    headers: { "access-control-allow-origin": "*" },
    body: JSON.stringify({ data: [{ id: "llama3.2:latest" }] }) }));
  const shot = (name) => SHOTS &&
    page.screenshot({ path: `${SHOTS}/${name}.png` });

  // 1. Start page, in German
  await page.goto(BASE);
  await page.evaluate(() => localStorage.setItem("napchat.lang", "de"));
  await page.reload();
  await page.waitForSelector("#page-title");
  const cards = await page.locator(".gallery-card:not(.gallery-card--all)")
    .count();
  check(cards >= 5, `start page shows the methods (${cards})`);
  check(await page.locator(".main-nav a").first().textContent() ===
    "Start", "menu is in German");
  await shot("1-start");
  await a11y(page, "start page");
  check(await page.locator(".site-footer #meadow-jelly").count() === 1,
    "the jellyfish swims in the footer");
  // Phone: one "Menu" button opens the menu, Escape closes it.
  await page.setViewportSize({ width: 390, height: 800 });
  await page.click(".menu-toggle");
  check(await page.locator('.main-nav a[href="#/creator"]').isVisible(),
    "the phone menu opens");
  await page.keyboard.press("Escape");
  check(!(await page.locator(".main-nav").isVisible()),
    "Escape closes the phone menu");
  await page.setViewportSize({ width: 1280, height: 900 });

  // 2. Ready-made setup → creator
  // The old name of the setup still works (shared links, QR codes).
  await page.goto(`${BASE}#/preset/purr-ai`);
  await page.waitForSelector("#preset-load");
  // The setup's button sits on the card of its method, "Three Bowls".
  await page.goto(`${BASE}#/methods`);
  await page.waitForSelector(".method-card");
  check(await page.locator('.method-card:has(a[href="#/method/purr-bowls"])'
    + ' a[href="#/preset/purr-bowls"]').count() === 1 &&
    await page.locator('.method-card a[href^="#/preset/"]').count() === 2,
  "the ready-made setup is offered on the card of its method");
  await page.goto(`${BASE}#/preset/purr-bowls`);
  await page.click("#preset-load");
  await page.waitForURL(/#\/creator/);
  const config = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("napchat.config")));
  check(config.cards.length === 3, "setup loads three cards");
  check(config.method === "purr-bowls", "the setup keeps its method");
  for (const step of ["start", "role", "cards", "ai", "share"]) {
    await page.click(`.creator-nav-step[data-step-go="${step}"]`);
    await a11y(page, `creator, step ${step}`);
  }

  // 2b. Creator: steps, building blocks, copy a card, short QR link
  await page.click('.creator-nav-step[data-step-go="cards"]');
  check(await page.evaluate(() => document.activeElement.id) ===
    "c-step-cards", "creator opens the cards step");
  await page.click('.card-fieldset:not([hidden]) [data-snippet="short"]');
  check((await page.inputValue("#c-card0-prompt")).includes(
    "höchstens 5 Sätze"), "a building block lands in the instruction");
  // Tips: an example lands in the instruction (at the end).
  await page.click(".card-fieldset:not([hidden]) .prompt-tips summary");
  await page.click(
    '.card-fieldset:not([hidden]) [data-example="quizCat"]');
  check((await page.inputValue("#c-card0-prompt")).includes(
    "Du bist Mimi") && (await page.inputValue("#c-card0-prompt"))
    .includes("höchstens 5 Sätze"), "an example lands in the instruction");
  await page.check('input[name="c-card0-temper"][value="cheerful"]');
  // The preview shows the role frame around the card's instruction.
  await page.click(".card-fieldset:not([hidden]) .prompt-preview summary");
  await page.waitForFunction(() => document.querySelector(
    ".card-fieldset:not([hidden]) .prompt-preview pre").textContent);
  const preview = await page.textContent(
    ".card-fieldset:not([hidden]) .prompt-preview pre");
  check(preview.startsWith("Das ist deine Rolle") &&
    preview.includes("Bleib immer in deiner Rolle"),
  "the bot instruction has the role frame");
  // Local AI while napchat already runs locally (http): no hint to
  // download napchat (it shows only on https, e.g. GitHub Pages).
  await page.click('.creator-nav-step[data-step-go="ai"]');
  await page.selectOption("#c-ai-preset", "ollama");
  check(await page.locator("#c-ai-local").count() === 1 &&
    !(await page.locator("#c-ai-local").isVisible()),
    "no download hint when napchat runs locally");
  // Ollama runs on the laptop (pretend): one click fills it in.
  await page.waitForSelector("#c-ai-found:not([hidden])");
  await page.click("#c-ai-found-use");
  check(/^http:\/\/.+:11434\/v1$/.test(await page.inputValue("#c-ai-url"))
    && await page.inputValue("#c-ai-model") === "llama3.2:latest",
  "the creator finds Ollama on the laptop and fills it in");
  // "Test the connection": a tiny chat with the pretend AI.
  check(!(await page.locator(".ai-key").first().isVisible()),
    "a local AI shows no key field");
  await page.click("[data-ai-test]");
  await page.waitForSelector("#c-ai-test.ai-test-result--ok");
  check(await page.locator("#c-ai-models option").count() === 1,
    "the connection test works and suggests the models");
  // napchat proxy without room code: a warning at once.
  await page.selectOption("#c-ai-preset", "proxy");
  check(await page.locator("#c-ai-room").isVisible(),
    "the proxy address without room code shows a warning");
  await page.selectOption("#c-ai-preset", "ollama");
  // Temperature slider: the value in words, saved with the setup.
  await page.fill("#c-ai-temp", "1.2");
  await page.waitForFunction(() => JSON.parse(localStorage.getItem(
    "napchat.config")).ai.temperature === 1.2);
  check((await page.textContent("#c-ai-temp-out")).includes("1.2"),
    "the temperature slider explains its value and is saved");
  await page.click('.creator-nav-step[data-step-go="share"]');
  await page.waitForSelector("[data-qr] svg");
  await page.click('[data-action="qr-big"]');
  check(await page.locator("#qr-dialog .qr-big svg").isVisible(),
    "the QR code shows big");
  await page.keyboard.press("Escape");
  // Run locally (serve.py): the QR code leads to the Wi-Fi address.
  const lan = await page.evaluate(async () =>
    (await (await fetch("lan.json")).json()).address);
  if (lan) {
    await page.waitForFunction((a) => document.querySelector(
      "[data-qr-note]").textContent.includes(a), lan);
    check(true, `the QR code leads tablets to ${lan}`);
  }
  await page.click('.creator-nav-step[data-step-go="cards"]');
  await page.click("[data-card-copy]");
  await page.waitForFunction(() => JSON.parse(localStorage.getItem(
    "napchat.config")).cards.length === 4);
  check(true, "a card can be copied");
  const after = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("napchat.config")));
  check(after.cards[0].temper === "cheerful", "a card keeps its temperament");
  config.cards = after.cards;
  // Use the built-in chat with a local AI (answered by fakeAi).
  // First leave the creator: it saves its own form when left.
  await page.goto(`${BASE}#/play`);
  await page.waitForSelector("#page-title");
  config.ai = { preset: "ollama", baseUrl: "http://localhost:11434/v1",
    model: "llama3.2", temperature: 0.3 };
  await page.evaluate((c) => localStorage.setItem("napchat.config",
    JSON.stringify(c)), config);

  // 2c. Page "Download & run locally": footer link, copy button
  await page.click('.footer-links a[href="#/page/local"]');
  await page.waitForSelector(".code-box");
  check((await page.locator(
    'a[href$="/releases/latest/download/napchat.zip"]').count()) > 0,
    "the local page offers the ZIP of the latest release");
  check(/^napchat \d+\.\d+\.\d+$/.test(
    await page.textContent("#app-version")), "the footer shows the version");
  const copy = page.locator(".code-box", { hasText: "localhost:8000" })
    .locator(".code-copy");
  await copy.click();
  await page.waitForFunction(() => [...document.querySelectorAll(
    ".code-copy")].some((b) => b.textContent.includes("✓")));
  check(true, "a code block can be copied");
  // Step-by-step guides: one system tab is chosen, steps move on.
  check(await page.locator('.guides [role="tab"][aria-selected="true"]')
    .count() === 1, "the guide preselects one system");
  const shown = page.locator(".guides .guide:not([hidden])");
  const status = shown.locator(".guide-status");
  const before = await status.textContent();
  await shown.locator('[data-guide-move="1"]').click();
  await page.waitForFunction((old) => document.querySelector(
    ".guides .guide:not([hidden]) .guide-status").textContent !== old,
  before);
  check(/2/.test(await status.textContent()), "the guide goes to step 2");
  await page.click('.guides [role="tab"]:not([aria-selected="true"])');
  check(await page.locator(".guides .guide:not([hidden])").count() === 1,
    "another system tab shows its own guide");
  await page.click("details.problem summary");
  check(await page.locator("details.problem[open]").count() === 1,
    "a problem card opens with its help");
  await a11y(page, "page Download & run locally");
  // The ethics page: from the footer, a position of its own.
  await page.click('.footer-links a[href="#/page/ethics"]');
  await page.waitForFunction(() => /ethi/i.test(
    document.querySelector(".prose--page h1")?.textContent || ""));
  check(await page.locator(".prose--page table").count() === 1,
    "the footer leads to napchat's own ethics page");
  await a11y(page, "ethics page");
  // Sheets to print: info for parents, with a print button.
  await page.goto(`${BASE}#/page/info-parents`);
  await page.waitForSelector('.prose--page h1');
  check(await page.locator('main [data-action="print"]').count() === 1,
    "the info sheet for parents opens and can be printed");
  await a11y(page, "info sheet");
  // The agreements: a poster for the group, notes for the facilitator.
  await page.goto(`${BASE}#/page/agreements`);
  await page.waitForSelector(".prose--page .poster--page");
  check(await page.locator(".poster--page li, .poster--page p")
    .count() >= 5, "the agreements poster opens");
  await a11y(page, "agreements");

  // 3. Avatar builder: tabs and a scene
  await page.goto(`${BASE}#/play/0`);
  await page.reload();
  await page.waitForSelector(".studio-tabs");
  await page.click("#tab-scene");
  check(await page.locator("#pane-scene").isVisible(), "scene tab opens");
  await page.click('.bg-choice:has(input[value="sea"])');
  check(await page.locator("#studio-stage .av-bg").count() === 1,
    "the cat sits in front of the sea");
  await page.focus("#tab-scene");
  await page.keyboard.press("ArrowRight");
  check(await page.evaluate(() => document.activeElement.id) ===
    "tab-moves", "arrow keys move between tabs");
  await shot("2-avatar");
  await a11y(page, "avatar builder");
  await page.click('[data-step="chat"]');

  // 4. Chat with the pretend AI
  check((await page.textContent("#chat-ai")).includes("11434"),
    "the chat shows which AI and address answer");
  await page.fill("#chat-input", "Hallo, wer bist du?");
  await page.keyboard.press("Enter");
  await page.waitForSelector(".msg--bot");
  check((await page.locator(".msg--bot").last().textContent())
    .includes("Wie schön"), "the bot answers");
  await page.waitForFunction(() => !document.getElementById("chat-log")
    .hasAttribute("aria-busy"));
  check((await page.locator(".msg--bot").last().textContent())
    .includes(ANSWER) && await page.locator(".msg--bot").count() === 1,
  "the answer, word by word, ends as one whole message");
  check(seenMaxTokens > 0 && seenMaxTokens <= 600,
    `the chat limits the answer length (${seenMaxTokens} tokens)`);
  check(seenTemperature === 0.3, "the chat uses the chosen temperature");
  // "Stop the answer": the message comes back to the text box.
  await page.fill("#chat-input", "Erzähl was – SLOW");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#chat-stop:not([hidden])");
  await page.click("#chat-stop");
  await page.waitForSelector("#chat-stop[hidden]", { state: "attached" });
  check(await page.inputValue("#chat-input") === "Erzähl was – SLOW" &&
    await page.locator(".msg--user").count() === 1 &&
    await page.evaluate(() => document.activeElement.id) ===
      "chat-input", "a running answer can be stopped");
  // Too long for the model: a clear message, the text comes back.
  await page.fill("#chat-input", "Erzähl was – LONG");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => /400|Chat|chat/.test(
    document.getElementById("page-status")?.textContent || "") &&
    !document.getElementById("chat-log").hasAttribute("aria-busy"));
  check(/zu lang|too long/.test(
    await page.textContent("#page-status")), "error 400 says: too long");
  check(await page.inputValue("#chat-input") === "Erzähl was – LONG",
    "a chat too long for the model gets a clear message");
  await page.fill("#chat-input", "");
  check((await page.textContent("#mood-text")).trim().length > 2,
    "the cat's mood shows as text");
  await page.uncheck("#mood-toggle");
  check(!(await page.locator("#mood-text").isVisible()),
    "the mood text can be switched off");
  await page.click('[data-chat="meadow"]');
  check(await page.locator(".site-footer .cat-btn--guest").count() > 0,
    "the group's cat moves to the meadow");
  await a11y(page, "chat");

  // 5. Stop / help
  await page.click('[data-chat="help"]');
  check(await page.locator("#chat-help").isVisible(),
    "stop / help window opens");
  await shot("3-help");
  await page.keyboard.press("Escape");
  check(!(await page.locator("#chat-help").isVisible()) &&
    await page.evaluate(() => document.activeElement.dataset.chat) ===
    "help", "Escape closes it, focus goes back");

  // 6. X-ray view shows the hidden instruction
  await page.click(".chat .xray summary");
  check((await page.locator(".chat .xray-prompt").textContent())
    .length > 50, "x-ray view shows the bot instruction");
  check((await page.locator(".chat .xray-prompt").textContent())
    .includes("Workshop-Leitung"),
  "every bot gets the fixed safety rule (points to the workshop leader)");
  check((await page.locator(".chat .xray-prompt").textContent())
    .includes("einfacher Sprache"),
  "bots answer in plain language by default");

  // The API key belongs to the address it was typed in for: a setup
  // from a link or a file with another address never gets it.
  const keys = await page.evaluate(async () => {
    const { setApiKey } = await import("./js/chat/setApiKey.js");
    const { getApiKey } = await import("./js/chat/getApiKey.js");
    setApiKey("test-key", "https://api.mistral.ai/v1");
    const found = [getApiKey("https://api.mistral.ai/v1/"),
      getApiKey("https://evil.example/v1"),
      getApiKey("http://api.mistral.ai/v1")];
    setApiKey("", "");
    return found;
  });
  check(keys.join() === "test-key,,",
    "the API key goes only to the address it was typed in for");

  // Word-by-word answers with any line end ("\r\n" e.g. from
  // llama-cpp-python), and a last line without a line end.
  const streams = await page.evaluate(async () => {
    const { readStream } = await import("./js/chat/readStream.js");
    const line = (word) => "data: " + JSON.stringify(
      { choices: [{ delta: { content: word } }] });
    const read = (body) => readStream(new Response(body), () => {},
      () => {});
    return [await read(`${line("Mi")}\r\n\r\n${line("au!")}\r\n\r\n`),
      await read(`${line("Mi")}\r\r${line("au!")}\r\r`),
      await read(`${line("Mi")}\n\n${line("au!")}`)];
  });
  check(streams.every((s) => s === "Miau!"),
    "word-by-word answers work with every line end");

  // A long chat: only its end goes to the AI, starting with the group.
  const sent = await page.evaluate(async () => {
    const { recentMessages, RECENT_MESSAGES } = await import(
      "./js/chat/recentMessages.js");
    const chat = Array.from({ length: 51 }, (_, k) =>
      ({ role: k % 2 ? "assistant" : "user", text: String(k) }));
    const end = recentMessages(chat);
    return { max: RECENT_MESSAGES, n: end.length, first: end[0].role,
      last: end.at(-1).text, short: recentMessages(chat.slice(0, 3))
        .length };
  });
  check(sent.n <= sent.max && sent.first === "user" &&
    sent.last === "50" && sent.short === 3,
  `a long chat sends only its last ${sent.max} messages`);

  // 7. Evaluation
  await page.click('[data-step="report"]');
  await page.waitForSelector("#report-title");
  check(await page.locator(".report .bar-list, .report .xray").count() >
    0, "evaluation shows");
  await shot("4-report");
  await a11y(page, "evaluation");
  await page.goto(`${BASE}#/methods`);
  await page.waitForSelector(".method-card, .gallery-card");
  await a11y(page, "methods");

  // A setup link never replaces a saved setup without asking.
  const savedSetup = await page.evaluate(() =>
    localStorage.getItem("napchat.config"));
  const other = await page.evaluate(async () => {
    const { encodeConfig } = await import("./js/config/encodeConfig.js");
    const { makeEmptyConfig } = await import(
      "./js/config/makeEmptyConfig.js");
    const config = makeEmptyConfig();
    config.title = "Fremdes Setup";
    config.ai = { preset: "custom", baseUrl: "https://example.org/v1",
      model: "x" };
    return encodeConfig(config);
  });
  await page.goto(`${BASE}#/load/${other}`);
  await page.waitForSelector("#load-replace");
  check(await page.evaluate(() => localStorage.getItem("napchat.config"))
    === savedSetup && (await page.textContent("main"))
    .includes("https://example.org/v1"),
  "a setup link asks before it replaces the saved setup (shows its AI)");
  await a11y(page, "load a setup link");
  await page.click("#load-keep");
  await page.waitForURL(/#\/play$/);
  check(await page.evaluate(() => localStorage.getItem("napchat.config"))
    === savedSetup, "\"Keep the current setup\" keeps it");
  await page.goto(`${BASE}#/load/${other}`);
  await page.click("#load-replace");
  await page.waitForURL(/#\/play$/);
  check(await page.evaluate(() => JSON.parse(localStorage.getItem(
    "napchat.config")).title) === "Fremdes Setup",
  "\"Load the setup\" replaces it");
  await page.evaluate((saved) => localStorage.setItem("napchat.config",
    saved), savedSetup);

  // A setup file in the creator, too: asks first, "Cancel" keeps.
  await page.goto(`${BASE}#/creator`);
  await page.reload();
  await page.click('.creator-nav-step[data-step-go="start"]');
  const file = { name: "fremd.json", mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ napchat: 1,
      title: "Fremde Datei", cards: [{ name: "X" }],
      ai: { preset: "custom", baseUrl: "https://example.org/v1" } })) };
  let asked = "";
  page.once("dialog", (d) => { asked = d.message(); d.dismiss(); });
  await page.setInputFiles('[data-action="import"]', file);
  // The file is read in the background: give it a moment.
  await page.waitForTimeout(500);
  check(asked.includes("Fremde Datei") &&
    asked.includes("https://example.org/v1") &&
    await page.evaluate(() => localStorage.getItem("napchat.config"))
    === savedSetup, "a setup file asks before it replaces (Cancel keeps)");
  page.once("dialog", (d) => d.accept());
  await page.setInputFiles('[data-action="import"]', file);
  await page.waitForFunction(() => JSON.parse(localStorage.getItem(
    "napchat.config")).title === "Fremde Datei");
  check(true, "a setup file replaces it after \"OK\"");

  // End of the workshop: one click deletes everything on the device.
  await page.goto(`${BASE}#/play`);
  await page.waitForSelector('[data-action="end-workshop"]');
  await a11y(page, "play screen with \"Workshop over?\"");
  page.once("dialog", (d) => d.accept());
  await page.click('[data-action="end-workshop"]');
  await page.waitForFunction(() => location.hash === "#/" &&
    !localStorage.getItem("napchat.config"));
  const left = await page.evaluate(() => [localStorage, sessionStorage]
    .flatMap((store) => Object.keys(store))
    .filter((key) => /^napchat\.(config|chat|avatar|report|apikey)/
      .test(key)));
  check(left.length === 0,
    `"Delete everything on this device" leaves nothing (${left})`);

  // 8. Language switch
  await page.click('[data-lang="en"]');
  await page.waitForFunction(() =>
    document.querySelector(".main-nav a").textContent === "Home");
  check(true, "language switches to English");

  // 9. Offline version: once opened, the page loads without network.
  const offline = await browser.newContext();
  const tab = await offline.newPage();
  tab.on("pageerror", (e) => errors.push(e.message));
  await tab.goto(`${BASE}#/methods`);
  await tab.waitForFunction(() => navigator.serviceWorker.controller,
    null, { timeout: 20000 });
  await offline.setOffline(true);
  await tab.reload();
  await tab.waitForSelector("#page-title");
  check(true, "napchat opens without network (offline version)");
  await offline.close();

  check(barriers.length === 0, "no accessibility barriers found (axe," +
    ` WCAG 2.2 AA, day and night)${barriers.map((b) => `\n  ${b}`)
      .join("")}`);
  check(await page.evaluate(() => Boolean(document.querySelector(
    'meta[http-equiv="Content-Security-Policy"]'))),
  "the page has a Content Security Policy (no violation above)");
  check(errors.length === 0, `no console errors ${errors.join(" | ")}`);
  await browser.close();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
