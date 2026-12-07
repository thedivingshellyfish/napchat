import { t } from "../i18n/t.js";
import { TEMPERAMENTS } from "../config/temperaments.js";

/**
 * A small label with the card's temperament, e.g. "😄 cheerful".
 * Nothing for cards without one.
 *
 * @param {string} id - temperament id
 * @returns {string} HTML
 */
export function temperChip(id) {
  const temper = TEMPERAMENTS.find((x) => x.id === id);
  if (!temper || temper.id === "none") return "";
  return `<p class="temper-chip"><span aria-hidden="true">${
    temper.icon}</span> ${t("play.temper")}: ${t(`temper.${id}`)}</p>`;
}
