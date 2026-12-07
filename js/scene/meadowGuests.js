import { sessionGet } from "../util/sessionGet.js";

/**
 * Which groups sent their own avatar cat to the meadow in this tab
 * (button in the chat, see toggleMeadowGuest).
 *
 * @returns {number[]} card positions, e.g. [0, 2]
 */
export function meadowGuests() {
  try {
    const list = JSON.parse(sessionGet("meadow") || "[]");
    return Array.isArray(list)
      ? list.filter((n) => Number.isInteger(n) && n >= 0 && n < 10) : [];
  } catch {
    return [];
  }
}
