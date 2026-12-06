import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * Wrap an avatar drawing so it can come alive (see makeAlive.js).
 *
 * The cat itself is a real button: a click, a tap, Enter or Space
 * pets it (WCAG 2.1.1). The drawing inside stays decoration; the
 * button carries the name. Hearts and "Zzz" appear in an extra layer
 * that screen readers skip.
 *
 * @param {string} svg - avatar drawing (from drawAvatar)
 * @param {string} name - the cat's name, e.g. the bot's name
 * @param {string} [id] - id for the box (to find it again)
 * @returns {string} HTML
 */
export function liveCat(svg, name, id = "") {
  const label = escapeHtml(t("live.pet", { name }));
  return `<div class="live-cat"${id ? ` id="${id}"` : ""}>
    <button type="button" class="live-cat-pet" aria-label="${label}"
      title="${label}"><span class="live-cat-art">${svg}</span></button>
    <span class="live-cat-fx" aria-hidden="true"></span>
  </div>`;
}
