import { t } from "../i18n/t.js";
import { fieldText } from "./fieldText.js";

/**
 * Step 1: name the workshop. The method itself is fixed - only one
 * ready-made method ships with napchat (see app/methods.js).
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionMethod(config) {
  return `<section class="panel" aria-labelledby="c-step1">
    <h2 id="c-step1"><span class="step-nr" aria-hidden="true">1</span>
      ${t("creator.step1")}</h2>
    <p>${t("creator.step1Text")}</p>
    ${fieldText({ id: "c-title", label: t("creator.title"),
      value: config.title, max: 120 })}
  </section>`;
}
