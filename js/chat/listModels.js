/**
 * Ask an AI server which models it has (GET <address>/models, the
 * OpenAI-compatible list; Ollama and LM Studio show what is
 * installed). Used to suggest model names in the creator.
 *
 * Never throws: if the server has no list, the answer is [].
 *
 * @param {string} baseUrl - e.g. http://localhost:11434/v1
 * @param {string} key - API key ("" for local models)
 * @returns {Promise<string[]>} model names, e.g. ["llama3.2:latest"]
 */
export async function listModels(baseUrl, key) {
  if (!baseUrl) return [];
  const headers = key ? { Authorization: `Bearer ${key}` } : {};
  try {
    const response = await fetch(`${baseUrl.replace(/\/+$/, "")}` +
      "/models", { headers, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return [];
    const data = await response.json();
    const ids = Array.isArray(data?.data)
      ? data.data.map((m) => m?.id) : [];
    return ids.filter((id) => typeof id === "string").slice(0, 200);
  } catch {
    return [];
  }
}
