/**
 * Read the address part after "#" and find out what to show.
 *
 * Examples:
 *   ""                         → { view: "home" }
 *   "#/methods"                → { view: "home", section: "methods" }
 *   "#/method/build-your-bot"    → { view: "method", id: "build-your-bot" }
 *   "#/method/x/schedule"      → … plus section: "schedule"
 *   "#/page/privacy"           → { view: "page", id: "privacy" }
 *   "#/creator"                → { view: "creator" }
 *   "#/try"                    → { view: "play", edit: true }
 *   "#/play" / "#/play/2"      → { view: "play" } / { view: "card" }
 *   "#/load/<packed setup>"    → { view: "load", id: "<packed>" }
 *
 * @param {string} hash - location.hash
 * @returns {{view: string, id?: string, section?: string, edit?: boolean}}
 */
export function parseRoute(hash) {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [first, id, section] = parts.map(safeDecode);
  if (!first) return { view: "home" };
  if (first === "methods") return { view: "home", section: "methods" };
  if (first === "method" && id) return { view: "method", id, section };
  if (first === "page" && id) return { view: "page", id, section };
  if (first === "creator") return { view: "creator" };
  if (first === "try") return { view: "play", edit: true };
  if (first === "play" && id) return { view: "card", id };
  if (first === "play") return { view: "play" };
  if (first === "load") return { view: "load", id: id || "" };
  if (first === "preset" && id) return { view: "preset", id };
  return { view: "missing" };
}

/**
 * Decode one address part; broken parts are kept as they are.
 *
 * @param {string} part - address part
 * @returns {string}
 */
function safeDecode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}
