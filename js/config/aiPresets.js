/**
 * Ready-made AI connections, from strongest to weakest privacy.
 *
 * All use the "OpenAI-compatible" chat format (/v1/chat/completions).
 * mode: "local" (no key), "api" (key needed, entered on the device
 * only for the session), "copy" (copy & paste, no connection).
 * Model names are examples – check what your provider offers.
 * Descriptions: UI keys "ai.preset.<id>".
 */
export const AI_PRESETS = [
  { id: "ollama", mode: "local", name: "Ollama",
    baseUrl: "http://localhost:11434/v1", model: "llama3.2" },
  { id: "lmstudio", mode: "local", name: "LM Studio",
    baseUrl: "http://localhost:1234/v1", model: "" },
  // The key stays on the facilitator's laptop (tools/proxy.py), so
  // the devices need none.
  { id: "proxy", mode: "local", name: "napchat proxy",
    baseUrl: "http://localhost:8787/v1", model: "" },
  { id: "mistral", mode: "api", name: "Mistral AI (EU)",
    baseUrl: "https://api.mistral.ai/v1", model: "mistral-small-latest" },
  { id: "scaleway", mode: "api", name: "Scaleway (EU)",
    baseUrl: "https://api.scaleway.ai/v1", model: "" },
  { id: "ionos", mode: "api", name: "IONOS AI Model Hub (EU)",
    baseUrl: "https://openai.inference.de-txl.ionos.com/v1", model: "" },
  { id: "custom", mode: "api", name: "Custom", baseUrl: "", model: "" },
  { id: "copy", mode: "copy", name: "Copy & paste", baseUrl: "",
    model: "" },
];
