import { t } from "../i18n/t.js";
import { FOOTPRINT as F } from "./footprint.js";
import { formatNumber } from "./formatNumber.js";

/**
 * Water and energy for the bot's answers – as an honest range, with
 * everyday comparisons and the sources. Local models (on your own
 * computer) need no cooling water in a data centre; that is said
 * clearly.
 *
 * @param {number} answers - number of bot answers
 * @param {boolean} local - the AI runs on this computer
 * @returns {string} HTML
 */
export function footprintBox(answers, local) {
  const n = Math.max(answers, 0);
  const range = (part, unit) => t("report.range", {
    low: formatNumber(F[part].low * n), high: formatNumber(F[part].high
      * n), unit });
  // Comparisons are rough, so they are rounded (no false precision).
  const round = (value) => formatNumber(value < 3
    ? Math.round(value * 10) / 10 : Math.round(value));
  const sips = round(F.water.high * n / F.sip);
  const glasses = round(F.water.high * n / F.glass);
  const minutes = round(F.energy.high * n / F.ledWatts * 60);
  const phone = round(F.energy.high * n / F.phoneWh * 100);
  const sources = F.sources.map((s) => `<li><a href="${s.url}"
    rel="noopener">${t(`report.source.${s.id}`)}</a></li>`).join("");
  return `<div class="footprint">
    <div class="stat-tile"><p class="stat-label">${t("report.water")}</p>
      <p class="stat-value">${range("water", "ml")}</p>
      <p class="stat-note">${t("report.waterCompare",
        { sips, glasses })}</p></div>
    <div class="stat-tile"><p class="stat-label">${t("report.energy")}</p>
      <p class="stat-value">${range("energy", "Wh")}</p>
      <p class="stat-note">${t("report.energyCompare",
        { minutes, phone })}</p></div>
  </div>
  <p class="field-hint">${t("report.footprintHint",
    { n: String(n) })}${local ? " " + t("report.footprintLocal") : ""}</p>
  <details class="footprint-sources"><summary>${t("report.sourcesTitle")}
    </summary><p>${t("report.sourcesText")}</p><ul>${sources}</ul>
  </details>`;
}
