import { t } from "../i18n/t.js";
import { SETUPS } from "../app/setups.js";
import { fieldText } from "./fieldText.js";

/**
 * Step "Start": the title of the workshop, plus a quick start –
 * load a ready-made setup, load a setup file, or begin empty.
 *
 * @param {object} config - current setup
 * @returns {string} HTML (inside the step panel)
 */
export function sectionMethod(config) {
  const presets = SETUPS.map((id) => `<a class="quick-choice"
      href="#/preset/${id}"><span class="quick-icon"
      aria-hidden="true">🐾</span><span class="quick-text">
      <strong>${t(`setup.${id}`)}</strong>
      <span>${t("creator.quick.presetText")}</span></span></a>`)
    .join("");
  return `${fieldText({ id: "c-title", label: t("creator.title"),
      value: config.title, max: 120 })}
    <h3>${t("creator.quick.title")}</h3>
    <div class="quick-grid">
      ${presets}
      <label class="quick-choice file-button">
        <span class="quick-icon" aria-hidden="true">📂</span>
        <span class="quick-text"><strong>${t("creator.import")}</strong>
          <span>${t("creator.quick.importText")}</span></span>
        <input type="file" accept="application/json,.json"
          data-action="import" class="visually-hidden-input"></label>
      <button type="button" class="quick-choice" data-action="new">
        <span class="quick-icon" aria-hidden="true">✨</span>
        <span class="quick-text"><strong>${t("creator.quick.new")}</strong>
          <span>${t("creator.quick.newText")}</span></span></button>
    </div>`;
}
