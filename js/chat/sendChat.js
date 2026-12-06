/** Longest wait for an answer: slow local models get 90 seconds. */
const WAIT_MS = 90_000;

/**
 * Send the chat to an AI that speaks the OpenAI-compatible format
 * (POST <address>/chat/completions) and return its answer.
 *
 * Errors are thrown as Error with a short code in `message`:
 * "noaddress", "network", "timeout", "auth", "model", "limit",
 * "server", "empty".
 *
 * @param {object} request
 * @param {string} request.baseUrl - e.g. http://localhost:11434/v1
 * @param {string} request.model - model name
 * @param {string} request.key - API key ("" for local models)
 * @param {string} request.system - the bot instruction
 * @param {object[]} request.messages - [{ role, text }]
 * @returns {Promise<string>} the bot's answer
 */
export async function sendChat({ baseUrl, model, key, system,
  messages }) {
  if (!baseUrl) throw new Error("noaddress");
  const headers = { "Content-Type": "application/json" };
  if (key) headers.Authorization = `Bearer ${key}`;
  const body = JSON.stringify({
    model, temperature: 0.7, stream: false,
    messages: [{ role: "system", content: system },
      ...messages.map((m) => ({ role: m.role, content: m.text }))],
  });
  let response;
  try {
    response = await fetch(`${baseUrl.replace(/\/+$/, "")}` +
      "/chat/completions", { method: "POST", headers, body,
      signal: AbortSignal.timeout(WAIT_MS) });
  } catch (error) {
    // No answer in time: say so, instead of waiting forever.
    throw new Error(error?.name === "TimeoutError" ? "timeout"
      : "network");
  }
  if (response.status === 401 || response.status === 403) {
    throw new Error("auth");
  }
  if (response.status === 404) throw new Error("model");
  if (response.status === 429) throw new Error("limit");
  if (!response.ok) throw new Error("server");
  const data = await response.json().catch(() => null);
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new Error("empty");
  return text.trim();
}
