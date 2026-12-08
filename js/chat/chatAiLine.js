import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { AI_PRESETS } from "../config/aiPresets.js";

/**
 * A small line below the chat: which AI answers, which model, at
 * which address – and whether the chat leaves the workshop network.
 * Transparency for the group, and a quick check for the facilitator:
 * a wrong address or model shows at once.
 *
 * @param {object} config - setup (ai: preset, baseUrl, model)
 * @returns {string} HTML ("" for copy & paste)
 */
export function chatAiLine(config) {
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  if (!preset || preset.mode === "copy") return "";
  const where = preset.mode === "api" ? t("chat.aiOnline")
    : t("chat.aiLocal");
  return `<p class="field-hint chat-ai" id="chat-ai">
    <span aria-hidden="true">🤖</span> ${t("chat.aiLine", {
      name: escapeHtml(preset.name),
      model: escapeHtml(config.ai.model || t("chat.aiNoModel")),
      address: `<code>${escapeHtml(config.ai.baseUrl || "–")}</code>` })}
    ${where}</p>`;
}
