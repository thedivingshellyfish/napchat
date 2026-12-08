// Unit tests for the chat helpers – run: node --test tests/unit/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readStream } from "../../js/chat/readStream.js";
import { recentMessages } from "../../js/chat/recentMessages.js";
import { getApiKey } from "../../js/chat/getApiKey.js";

/** A fetch Response that streams the given pieces of text. */
function streamOf(pieces) {
  const bytes = new TextEncoder();
  return new Response(new ReadableStream({
    start(controller) {
      for (const piece of pieces) controller.enqueue(bytes.encode(piece));
      controller.close();
    },
  }));
}

const line = (text) =>
  `data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}`;

test("readStream joins the pieces, with every kind of line end", async () => {
  for (const end of ["\n", "\r\n", "\r"]) {
    const seen = [];
    const text = await readStream(streamOf([
      line("Mi") + end + end, line("au") + end + end + "data: [DONE]",
    ]), (t) => seen.push(t), () => {});
    assert.equal(text, "Miau", JSON.stringify(end));
    assert.equal(seen.at(-1), "Miau");
  }
});

test("readStream reads a line split across two pieces", async () => {
  const whole = line("Hallo") + "\n\n";
  const text = await readStream(streamOf([whole.slice(0, 9),
    whole.slice(9)]), () => {}, () => {});
  assert.equal(text, "Hallo");
});

test("recentMessages keeps the end and starts with the group", () => {
  const chat = Array.from({ length: 30 }, (_, i) =>
    ({ role: i % 2 ? "assistant" : "user", text: String(i) }));
  const recent = recentMessages(chat, 5);
  assert.equal(recent[0].role, "user");
  assert.ok(recent.length <= 5);
  assert.equal(recent.at(-1).text, "29");
  assert.deepEqual(recentMessages(chat.slice(0, 3)), chat.slice(0, 3));
});

test("getApiKey gives the key only to its own address", () => {
  const store = new Map([["napchat.apikey", "sk-1"],
    ["napchat.apikeyFor", "https://api.mistral.ai"]]);
  globalThis.window = { sessionStorage: {
    getItem: (k) => store.get(k) ?? null } };
  try {
    assert.equal(getApiKey("https://api.mistral.ai/v1"), "sk-1");
    assert.equal(getApiKey("https://evil.example/v1"), "");
    assert.equal(getApiKey("https://api.mistral.ai.evil.example/v1"), "");
    assert.equal(getApiKey("not a url"), "");
  } finally {
    delete globalThis.window;
  }
});
