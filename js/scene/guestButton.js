import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { loadAvatar } from "../avatar/loadAvatar.js";
import { drawAvatar } from "../avatar/drawAvatar.js";

/**
 * A group's own avatar cat on the meadow: a button like the other
 * meadow cats (catButton), but drawn with the group's design.
 *
 * @param {number} i - card position
 * @param {string} name - the cat's name (the card's name)
 * @param {boolean} night - sleeping version?
 * @returns {string} HTML
 */
export function guestButton(i, name, night) {
  const safe = escapeHtml(name);
  const label = t(night ? "cat.labelNight" : "cat.labelDay",
    { name: safe });
  const art = drawAvatar(loadAvatar(i), { id: `meadow${i}${night}`,
    mood: night ? "sleep" : "happy", scene: false });
  return `<button type="button" class="cat-btn cat-btn--guest"
    data-cat="${safe}" data-night="${night}" data-guest="true"
    aria-label="${label}">
    <span class="cat-body">${art}</span>
    <span class="cat-bubble" aria-hidden="true"></span>
    <span class="guest-name" aria-hidden="true">${safe}</span>
  </button>`;
}
