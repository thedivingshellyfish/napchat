import { t } from "../i18n/t.js";

/**
 * A temperature in words, e.g. "0.7 – balanced: varied, mostly fits".
 *
 * @param {number|string} value - temperature from 0 to 1.5
 * @returns {string}
 */
export function temperatureText(value) {
  const number = Number(value);
  const level = number <= 0.3 ? "calm" : number <= 0.9 ? "balanced"
    : number <= 1.2 ? "playful" : "wild";
  return t("creator.temp." + level, { value: number.toFixed(1) });
}
