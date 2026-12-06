import { t } from "../i18n/t.js";
import { BACKGROUNDS } from "./avatarParts.js";
import { drawBackground } from "./drawBackground.js";

/**
 * Choose the scene behind the cat. Each choice shows a small, still
 * picture of the scene and its name (radio buttons).
 *
 * @param {string} value - chosen scene id
 * @returns {string} HTML
 */
export function bgPicker(value) {
  const choices = BACKGROUNDS.map((bg) => `<label class="bg-choice">
      <input type="radio" name="av-bg" value="${bg}"
        ${bg === value ? "checked" : ""}>
      <svg class="bg-thumb" viewBox="0 0 200 200" aria-hidden="true"
        focusable="false">${drawBackground(bg, `thumb-${bg}`) ||
        `<rect width="200" height="200" rx="22" class="bg-plain"/>`}
      </svg>
      <span>${t(`avatar.bg.${bg}`)}</span>
      <span class="chip-check" aria-hidden="true">✓</span></label>`)
    .join("");
  return `<fieldset class="field bg-picker">
    <legend>${t("avatar.bgTitle")}</legend>
    <p class="field-hint">${t("avatar.bgHint")}</p>
    <div class="bg-row">${choices}</div></fieldset>`;
}
