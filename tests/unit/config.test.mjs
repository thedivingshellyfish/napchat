// Unit tests for the setup checks – run: node --test tests/unit/
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateConfig } from "../../js/config/validateConfig.js";
import { cleanUrl } from "../../js/config/cleanUrl.js";
import { makeEmptyConfig } from "../../js/config/makeEmptyConfig.js";
import { MAX_CARDS } from "../../js/config/maxCards.js";

test("validateConfig turns anything into a valid setup", () => {
  for (const input of [null, undefined, 42, "text", [], {}]) {
    const config = validateConfig(input);
    assert.equal(config.napchat, 1);
    assert.equal(config.cards.length, 1);
    assert.equal(config.ai.preset, "copy");
    assert.equal(config.ai.temperature, 0.7);
  }
});

test("validateConfig keeps an empty setup as it is", () => {
  const empty = makeEmptyConfig();
  assert.deepEqual(validateConfig(empty), validateConfig(
    JSON.parse(JSON.stringify(empty))));
});

test("validateConfig drops unknown fields and cuts long texts", () => {
  const config = validateConfig({ title: "x".repeat(500), evil: "<b>",
    role: { name: "Taari", text: "hi", extra: 1 } });
  assert.equal(config.title.length, 120);
  assert.equal("evil" in config, false);
  assert.deepEqual(config.role, { name: "Taari", text: "hi" });
});

test("validateConfig keeps choices inside the allowed lists", () => {
  const config = validateConfig({
    cards: [{ color: "javascript:alert(1)", temper: "angry" }],
    ai: { preset: "nope", baseUrl: "javascript:alert(1)",
      temperature: 9 },
    look: { background: "<img>" },
    settings: { minutes: 999, timer: "yes" },
  });
  assert.notEqual(config.cards[0].color, "javascript:alert(1)");
  assert.equal(config.cards[0].temper, "none");
  assert.equal(config.ai.preset, "copy");
  assert.equal(config.ai.baseUrl, "");
  assert.equal(config.ai.temperature, 1.5);
  assert.equal(config.look.background, "meadow");
  assert.equal(config.settings.minutes, 30);
  assert.equal(config.settings.timer, false);
});

test("validateConfig rounds the temperature to one decimal", () => {
  assert.equal(validateConfig({ ai: { temperature: 0.33 } })
    .ai.temperature, 0.3);
  assert.equal(validateConfig({ ai: { temperature: -1 } })
    .ai.temperature, 0);
  assert.equal(validateConfig({ ai: { temperature: "x" } })
    .ai.temperature, 0.7);
});

test("validateConfig: plain language is on unless switched off", () => {
  assert.equal(validateConfig({}).settings.plain, true);
  assert.equal(validateConfig({ settings: { plain: "no" } })
    .settings.plain, true);
  assert.equal(validateConfig({ settings: { plain: false } })
    .settings.plain, false);
});

test("validateConfig allows at most MAX_CARDS cards", () => {
  const cards = Array.from({ length: MAX_CARDS + 5 }, () => ({}));
  assert.equal(validateConfig({ cards }).cards.length, MAX_CARDS);
});

test("cleanUrl accepts only http(s) addresses", () => {
  assert.equal(cleanUrl("https://api.mistral.ai/v1/"),
    "https://api.mistral.ai/v1");
  assert.equal(cleanUrl(" http://localhost:11434/v1 "),
    "http://localhost:11434/v1");
  for (const bad of ["javascript:alert(1)", "ftp://x", "data:text/html,x",
    "https://a b", 'https://x"><script>', 42, null]) {
    assert.equal(cleanUrl(bad), "", String(bad));
  }
});
