import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";

/**
 * Copy & paste instead of the built-in chat: three steps and a button
 * that copies the bot instruction.
 *
 * @param {object} card - character card
 * @param {object} config - setup
 * @returns {string} HTML
 */
export function copyPanel(card, config) {
  return `<section class="panel" aria-labelledby="chat-title">
    <h2 id="chat-title">${t("play.chatTitle")}</h2>
    <ol class="steps-list">
      <li>${t("play.copyStep1")}</li>
      <li>${t("play.copyStep2")}</li>
      <li>${t("play.copyStep3", {
        name: escapeHtml(config.role.name || "–") })}</li>
    </ol>
    <button type="button" class="button" data-action="copy-prompt">
      ${t("play.copyPrompt")}</button>
    <details class="prompt-box"><summary>${t("play.showPrompt")}
      </summary><pre tabindex="0"><code>${escapeHtml(
        buildSystemPrompt(card, config))}</code></pre></details>
    <p id="page-status" class="status" role="status"></p>
    <div class="button-row">
      <button type="button" class="button button--ghost"
        data-step="avatar">${t("chat.editAvatar")}</button>
    </div>
  </section>`;
}
