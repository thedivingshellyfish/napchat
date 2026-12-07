import { CARD_COLORS } from "./cardColors.js";

/** Start colours, in this order; card 9 starts again from the top. */
const START_COLORS = ["pink", "sky", "mint", "lemon", "lavender",
  "peach", "lilac", "cream"];

/**
 * A fresh, empty character card for position i.
 *
 * @param {number} i - position of the card (0 = first)
 * @returns {object} card
 */
export function makeEmptyCard(i) {
  const id = START_COLORS[i % START_COLORS.length];
  return {
    name: "", description: "", prompt: "", temper: "none",
    color: CARD_COLORS.find((c) => c.id === id).id,
  };
}
