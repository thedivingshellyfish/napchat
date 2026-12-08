import { readStream } from "./readStream.js";

/**
 * Longest wait for an answer: slow local models get 90 seconds.
 * With word-by-word answers: the longest pause between two pieces.
 */
const WAIT_MS = 90_000;

/**
 * Send the chat to an AI that speaks the OpenAI-compatible format
 * (POST <address>/chat/completions) and return its answer.
 *
 * With `onText`, the answer is asked for word by word ("stream") and
 * `onText` gets the text so far while it grows. An AI that cannot
 * stream simply sends it all at once – that works, too.
 *
 * With `signal`, the answer can be stopped: the text so far is
 * returned, or "stopped" is thrown if nothing came yet. With
 * `maxTokens`, the AI writes at most about that many tokens; an
 * answer cut off there ends with " …".
 *
 * Errors are thrown as Error with a short code in `message`:
 * "noaddress", "network", "timeout", "stopped", "auth", "model",
 * "limit", "toolong", "request", "server", "empty".
 *
 * @param {object} request
 * @param {string} request.baseUrl - e.g. http://localhost:11434/v1
 * @param {string} request.model - model name
 * @param {string} request.key - API key ("" for local models)
 * @param {string} request.system - the bot instruction
 * @param {object[]} request.messages - [{ role, text }]
 * @param {(text: string) => void} [request.onText] - text so far
 * @param {AbortSignal} [request.signal] - stops the answer
 * @param {number} [request.maxTokens] - longest answer, in tokens
 * @param {number} [request.temperature=0.7] - how surprising (0–1.5)
 * @returns {Promise<string>} the bot's answer
 */
export async function sendChat({ baseUrl, model, key, system,
  messages, onText, signal, maxTokens, temperature = 0.7 }) {
  if (!baseUrl) throw new Error("noaddress");
  const headers = { "Content-Type": "application/json" };
  if (key) headers.Authorization = `Bearer ${key}`;
  const body = JSON.stringify({
    model, temperature, stream: Boolean(onText),
    ...(maxTokens ? { max_tokens: maxTokens } : {}),
    messages: [{ role: "system", content: system },
      ...messages.map((m) => ({ role: m.role, content: m.text }))],
  });
  // Give up after WAIT_MS of silence; every piece restarts the clock.
  const stop = new AbortController();
  let timer = 0;
  const alive = () => {
    clearTimeout(timer);
    timer = setTimeout(() => stop.abort(new DOMException("slow",
      "TimeoutError")), WAIT_MS);
  };
  // Stopped by the group ("Stop the answer", "Stop / help").
  signal?.addEventListener("abort", () => stop.abort(
    new DOMException("stopped", "AbortError")), { once: true });
  const silent = (error) => {
    const why = stop.signal.reason?.name;
    if (why === "AbortError") throw new Error("stopped");
    // No answer in time: say so, instead of waiting forever.
    throw new Error(why === "TimeoutError" ||
      error?.name === "TimeoutError" ? "timeout" : "network");
  };
  if (signal?.aborted) silent();
  alive();
  try {
    let response;
    try {
      response = await fetch(`${baseUrl.replace(/\/+$/, "")}` +
        "/chat/completions", { method: "POST", headers, body,
        signal: stop.signal });
    } catch (error) {
      silent(error);
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error("auth");
    }
    if (response.status === 404) throw new Error("model");
    if (response.status === 429) throw new Error("limit");
    if (response.status === 413) throw new Error("toolong");
    if (response.status === 400) throw new Error(await badRequest(response));
    if (!response.ok) throw new Error("server");
    let text;
    const kind = response.headers.get("Content-Type") || "";
    // Some servers stream even when not asked: read that, too.
    if (kind.includes("text/event-stream")) {
      text = await readStream(response, onText || (() => {}), alive)
        .catch((error) =>
          error.message === "server" ? Promise.reject(error)
            : silent(error));
    } else {
      const data = await response.json().catch(() => null);
      text = data?.choices?.[0]?.message?.content;
      // Cut off at maxTokens: show that more would have come.
      if (text && data.choices[0].finish_reason === "length") {
        text = `${text.trimEnd()} …`;
      }
    }
    if (stop.signal.aborted && !text?.trim()) silent();
    if (typeof text !== "string" || !text.trim()) {
      throw new Error("empty");
    }
    return text.trim();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * What a "400 Bad Request" means: most often the chat (with the bot
 * instruction) is longer than the model can read at once.
 *
 * @param {Response} response - the refused answer
 * @returns {Promise<string>} "toolong" or "request"
 */
async function badRequest(response) {
  const text = (await response.text().catch(() => "")).slice(0, 2000);
  return /context|too long|too large|maximum|token/i.test(text)
    ? "toolong" : "request";
}
