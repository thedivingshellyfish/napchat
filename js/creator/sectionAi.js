import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { fieldSelect } from "./fieldSelect.js";
import { fieldText } from "./fieldText.js";
import { fieldApiKey } from "./fieldApiKey.js";
import { needsLocalStart } from "./needsLocalStart.js";

/**
 * The AI connection (part of the step "AI & settings"): which AI the
 * bots use. Copy & paste works at once, without any connection.
 * For AIs with a key, the key is typed in here (see fieldApiKey).
 * For local AIs on an https page, a hint leads to the page
 * "Download & run locally" (see needsLocalStart).
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionAi(config) {
  const options = AI_PRESETS.map((p) =>
    ({ value: p.id, label: `${p.name} – ${t("ai.mode." + p.mode)}` }));
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  return `<h3>${t("creator.aiTitle")}</h3>
    <p>${t("creator.aiText")}
      <a href="#/page/ai-guide">${t("creator.aiGuide")}</a></p>
    ${fieldSelect("c-ai-preset", t("creator.aiPreset"), options,
      config.ai.preset)}
    <p class="note" id="c-ai-note">${t("ai.preset." + preset.id)}</p>
    <div class="note local-hint" id="c-ai-local"
      ${needsLocalStart(preset) ? "" : "hidden"}>
      <p>${t("creator.localHint")}</p>
      <a class="button button--small" href="#/page/local">
        <span aria-hidden="true">💻</span> ${t("creator.localButton")}</a>
    </div>
    <div class="ai-fields" ${preset.mode === "copy" ? "hidden" : ""}>
      ${fieldText({ id: "c-ai-url", label: t("creator.aiUrl"),
        value: config.ai.baseUrl, type: "url",
        hint: t("creator.aiUrlHint") })}
      ${fieldText({ id: "c-ai-model", label: t("creator.aiModel"),
        value: config.ai.model, max: 80 })}
    </div>
    ${fieldApiKey(preset.mode !== "api")}`;
}
