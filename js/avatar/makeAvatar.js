import { FURS } from "./avatarParts.js";

/**
 * A fresh avatar for card number i: a plain cat, no extras yet.
 * The fur follows the cat on the play screen (cream, grey, ...).
 *
 * @param {number} i - card position (0 = first)
 * @returns {object} avatar
 */
export function makeAvatar(i) {
  return {
    fur: FURS[i % 4].id, eyes: "dark", nose: "pink", pattern: "none",
    mood: "happy", bg: "plain", items: [],
  };
}
