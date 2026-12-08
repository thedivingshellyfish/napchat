import { t } from "../i18n/t.js";
import { temperatureText } from "./temperatureText.js";

/**
 * The temperature slider: how surprising the AI answers (0 to 1.5).
 * Below it, a live line says in words what the value means
 * (see temperatureText), and a hint explains the scale.
 *
 * @param {number} value - current temperature
 * @returns {string} HTML
 */
export function fieldTemperature(value) {
  return `<div class="field field--range">
    <label for="c-ai-temp">${t("creator.tempLabel")}</label>
    <p class="field-hint" id="c-ai-temp-hint">${t("creator.tempHint")}</p>
    <input id="c-ai-temp" name="c-ai-temp" type="range" min="0"
      max="1.5" step="0.1" value="${value}"
      aria-describedby="c-ai-temp-hint c-ai-temp-out"
      aria-valuetext="${temperatureText(value)}">
    <output id="c-ai-temp-out" for="c-ai-temp">
      ${temperatureText(value)}</output></div>`;
}
