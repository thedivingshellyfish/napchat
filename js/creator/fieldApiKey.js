import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { getApiKey } from "../chat/getApiKey.js";

/**
 * The API key field (only for AIs that need a key). The key is typed
 * in here once and then used by every character card's chat.
 * It stays in this browser tab only: never in the setup, an export,
 * a link or a QR code. The field has no name, so the creator form
 * never reads it into the setup.
 *
 * @param {boolean} hidden - true if the chosen AI needs no key
 * @param {string} baseUrl - the AI address (the key belongs to it)
 * @returns {string} HTML
 */
export function fieldApiKey(hidden, baseUrl) {
  return `<div class="field ai-key" ${hidden ? "hidden" : ""}>
    <label for="c-ai-key">${t("creator.aiKey")}</label>
    <p class="field-hint" id="c-ai-key-hint">${t("creator.aiKeyHint")}</p>
    <input id="c-ai-key" type="password" autocomplete="off"
      spellcheck="false" aria-describedby="c-ai-key-hint"
      value="${escapeHtml(getApiKey(baseUrl))}">
  </div>
  <div class="field field--check ai-key" ${hidden ? "hidden" : ""}>
    <input id="c-ai-key-show" type="checkbox">
    <label for="c-ai-key-show">${t("creator.aiKeyShow")}</label></div>`;
}
