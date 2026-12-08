/**
 * The origin of an http(s) address: scheme, host and port, e.g.
 * "https://api.mistral.ai" for "https://api.mistral.ai/v1".
 *
 * @param {*} url - any address
 * @returns {string} the origin, or "" if it is no http(s) address
 */
export function originOf(url) {
  try {
    const parsed = new URL(String(url).trim());
    return /^https?:$/.test(parsed.protocol) ? parsed.origin : "";
  } catch {
    return "";
  }
}
