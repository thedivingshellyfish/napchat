import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { CARD_COLORS } from "../config/cardColors.js";

/**
 * One card in the method gallery on the start page: a picture, the
 * title, one short sentence and the duration. Nothing more – the
 * method page has the details. The whole card is one link.
 *
 * @param {string} id - method id
 * @param {object} meta - front matter (title, teaser, icon, color …)
 * @returns {string} HTML
 */
export function galleryCard(id, meta) {
  const color = CARD_COLORS.find((c) => c.id === meta.color)
    || CARD_COLORS[5];
  return `<li class="gallery-card" style="--tint:${color.value}">
    <span class="gallery-icon" aria-hidden="true">${
      escapeHtml(meta.icon || "📖")}</span>
    <h3><a href="#/method/${id}">${escapeHtml(meta.title || id)}</a></h3>
    <p>${escapeHtml(meta.teaser || meta.summary || "")}</p>
    <p class="gallery-time">${t("meta.duration")}: ${
      escapeHtml(meta.duration || "")}</p>
  </li>`;
}
