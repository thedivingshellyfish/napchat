import { t } from "../i18n/t.js";
import { BACKGROUNDS } from "../config/backgrounds.js";
import { fieldRadios } from "../creator/fieldRadios.js";
import { fieldColors } from "../creator/fieldColors.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * The "adjust look" panel of "Try it now": background, own picture
 * and the colour of each card. Changes show at once and are saved.
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function lookPanel(config) {
  const bgs = BACKGROUNDS.map((id) => ({ value: id, label: t("bg." + id) }));
  const colors = config.cards.map((card, i) => fieldColors(
    `look-color${i}`, escapeHtml(card.name ||
      t("play.cardN", { n: String(i + 1) })), card.color)).join("");
  return `<section class="panel look-panel" aria-labelledby="look-title">
    <h2 id="look-title">${t("look.title")}</h2>
    <p>${t("look.text")}</p>
    <form id="look-form">
      ${fieldRadios("look-bg", t("look.background"), bgs,
        config.look.background)}
      <div class="field">
        <label for="look-image">${t("look.image")}</label>
        <p class="field-hint" id="look-image-hint">${t("look.imageHint")}</p>
        <input id="look-image" type="file" accept="image/png,image/jpeg,
          image/webp,image/gif" aria-describedby="look-image-hint">
      </div>
      <h3>${t("look.cardColors")}</h3>
      <div class="look-colors">${colors}</div>
    </form>
    <div class="button-row">
      <a class="button button--ghost" href="#/creator">
        ${t("look.back")}</a>
      <a class="button" href="#/play">${t("look.done")}</a>
    </div>
    <p id="page-status" class="status" role="status"></p>
  </section>`;
}
