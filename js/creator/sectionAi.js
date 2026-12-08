import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { fieldSelect } from "./fieldSelect.js";
import { fieldText } from "./fieldText.js";
import { fieldApiKey } from "./fieldApiKey.js";
import { fieldTemperature } from "./fieldTemperature.js";
import { needsLocalStart } from "./needsLocalStart.js";
import { proxyLacksRoom } from "./proxyLacksRoom.js";

/**
 * The AI connection (part of the step "AI & settings"): which AI the
 * bots use. Copy & paste works at once, without any connection.
 * For AIs with a key, the key is typed in here (see fieldApiKey).
 * For local AIs on an https page, a hint leads to the page
 * "Download & run locally" (see needsLocalStart).
 * "Test the connection" tries the AI at once (see bindAiTest).
 * If Ollama runs on the laptop, a hint offers it (see bindAiFind).
 * The temperature slider sets how surprising the answers are.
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
    <div class="note local-hint" id="c-ai-found" hidden>
      <p id="c-ai-found-text" aria-live="polite"></p>
      <a href="#/page/school-network" id="c-ai-found-link" hidden>
        ${t("find.wifiLink")}</a>
      <button type="button" class="button button--small"
        id="c-ai-found-use"><span aria-hidden="true">🦙</span>
        ${t("find.use")}</button>
    </div>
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
      <p class="note note--warn" id="c-ai-room"
        ${proxyLacksRoom(preset.id, config.ai.baseUrl) ? "" : "hidden"}>
        ${t("test.room")}</p>
      ${fieldText({ id: "c-ai-model", label: t("creator.aiModel"),
        value: config.ai.model, max: 80, list: "c-ai-models" })}
      <datalist id="c-ai-models"></datalist>
      ${fieldTemperature(config.ai.temperature)}
    </div>
    ${fieldApiKey(preset.mode !== "api",
      config.ai.baseUrl)}
    <div class="ai-test" id="c-ai-testbox"
      ${preset.mode === "copy" ? "hidden" : ""}>
      <button type="button" class="button button--ghost button--small"
        data-ai-test><span aria-hidden="true">🔌</span>
        ${t("creator.aiTest")}</button>
      <p class="ai-test-result" id="c-ai-test" role="status"></p>
    </div>`;
}
