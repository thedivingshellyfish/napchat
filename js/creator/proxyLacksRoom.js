/**
 * Is this a napchat proxy address without its room code?
 *
 * The proxy (tools/proxy.py) only answers on
 * http://<laptop>:8787/<room-code>/v1. The ready-made address
 * http://localhost:8787/v1 has no code yet, so the proxy says no.
 *
 * @param {string} presetId - chosen AI connection
 * @param {string} url - address in the creator
 * @returns {boolean} true if the room code is missing
 */
export function proxyLacksRoom(presetId, url) {
  return presetId === "proxy" &&
    /^https?:\/\/[^/]+(\/v1)?\/?$/.test((url || "").trim());
}
