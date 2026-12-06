import { cardFieldset } from "./cardFieldset.js";
import { cardTabs } from "./cardTabs.js";
import { creatorState } from "./creatorState.js";

/**
 * Step "Character cards": one card is open, the others wait behind
 * their buttons in the card menu.
 *
 * @param {object} config - current setup
 * @returns {string} HTML (inside the step panel)
 */
export function sectionCards(config) {
  const count = config.cards.length;
  const current = Math.min(creatorState.card, count - 1);
  creatorState.card = current;
  const forms = config.cards
    .map((card, i) => cardFieldset(card, i, i !== current, count))
    .join("");
  return `${cardTabs(config.cards, current)}
    <div class="card-forms">${forms}</div>`;
}
