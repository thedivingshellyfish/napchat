import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { drawCat } from "../cat/drawCat.js";
import { cardColor } from "./cardColor.js";
import { cardFur } from "./cardFur.js";
import { hasAvatar } from "../avatar/hasAvatar.js";
import { loadAvatar } from "../avatar/loadAvatar.js";
import { drawAvatar } from "../avatar/drawAvatar.js";
import { temperChip } from "./temperChip.js";

/**
 * One character card on the play screen: a big link that groups tap.
 *
 * @param {object} card - character card
 * @param {number} i - position (0 = first)
 * @returns {string} HTML of a list item
 */
export function playCard(card, i) {
  const name = escapeHtml(card.name || t("play.cardN", { n: String(i + 1) }));
  return `<li class="play-card" data-card="${i}"
    style="--card-bg:${cardColor(card.color)}">
    <span class="play-card-cat ${cardFur(i)}">
      ${hasAvatar(i) ? drawAvatar(loadAvatar(i), { id: `card${i}` })
        : drawCat({ pose: "sit", mood: "happy" })}</span>
    <h2><a href="#/play/${i}">${name}</a></h2>
    <p>${escapeHtml(card.description)}</p>
    ${temperChip(card.temper)}
  </li>`;
}
