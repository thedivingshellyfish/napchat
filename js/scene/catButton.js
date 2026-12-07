import { drawCat } from "../cat/drawCat.js";
import { t } from "../i18n/t.js";

/**
 * Make one clickable cat for the meadow.
 *
 * It is a real <button> with a name, so it works with keyboard,
 * touch and screen readers. The drawing inside is decoration.
 *
 * @param {object} cat - entry from MEADOW_CATS
 * @param {boolean} night - sleeping version?
 * @returns {string} HTML
 */
export function catButton(cat, night) {
  const pose = night ? cat.night.pose : "sit";
  const mood = night ? "sleep" : "happy";
  const label = t(night ? "cat.labelNight" : "cat.labelDay",
    { name: cat.name });
  return `<button type="button" class="cat-btn ${cat.fur}"
    data-cat="${cat.name}" data-night="${night}"
    aria-label="${label}">
    <span class="cat-body">${drawCat({ pose, mood })}</span>
  </button>`;
}
