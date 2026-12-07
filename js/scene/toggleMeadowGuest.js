import { sessionSet } from "../util/sessionSet.js";
import { meadowGuests } from "./meadowGuests.js";
import { buildMeadow } from "./buildMeadow.js";

/**
 * Send the avatar cat of card i to the footer meadow, or bring it
 * back. Only for this browser tab (like the avatar itself).
 *
 * @param {number} i - card position
 * @returns {boolean} true if the cat is on the meadow now
 */
export function toggleMeadowGuest(i) {
  const list = meadowGuests();
  const there = list.includes(i);
  const next = there ? list.filter((n) => n !== i) : [...list, i];
  sessionSet("meadow", next.length ? JSON.stringify(next) : null);
  buildMeadow();
  return !there;
}
