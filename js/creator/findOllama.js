import { lanAddress } from "../util/lanAddress.js";

/** Names that only mean "this computer". */
const LOCAL = ["localhost", "127.0.0.1", "[::1]"];

/**
 * Look for Ollama on the laptop that serves napchat, quietly.
 *
 * Only when napchat itself runs from the laptop (http): there, the
 * browser may ask the laptop without a question to the user. From an
 * https website nothing is asked.
 * Tried at once, the Wi-Fi address wins (tablets can use it):
 * - the laptop's Wi-Fi address (from lan.json, or the address the
 *   page was opened with), e.g. http://192.168.0.23:11434/v1,
 * - http://localhost:11434/v1 (only this laptop itself).
 * Nothing leaves the room: these are the laptop's own addresses.
 *
 * @returns {Promise<{url: string, models: string[], wifi: boolean}
 *   | null>} where Ollama answered, its models, and whether tablets
 *   can reach it – or null if it was not found
 */
export async function findOllama() {
  if (window.location.protocol !== "http:") return null;
  const here = window.location.hostname;
  const local = LOCAL.includes(here);
  const wifi = local
    ? (await lanAddress()).replace(/^http:\/\//, "").replace(/:\d+$/, "")
    : here;
  const tries = [];
  if (wifi) tries.push({ url: `http://${wifi}:11434/v1`, wifi: true });
  if (local) tries.push({ url: "http://localhost:11434/v1", wifi: false });
  const answers = await Promise.all(tries.map(async (place) => {
    try {
      const response = await fetch(`${place.url}/models`,
        { signal: AbortSignal.timeout(2500) });
      if (!response.ok) return null;
      const data = await response.json();
      const models = (Array.isArray(data?.data) ? data.data : [])
        .map((m) => m?.id).filter((id) => typeof id === "string");
      return { ...place, models: models.slice(0, 200) };
    } catch {
      return null;
    }
  }));
  return answers.find(Boolean) || null;
}
