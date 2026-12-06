import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * "X-ray view": after the chat, the group may look at the hidden
 * instruction the bot got (the system prompt). That is the moment of
 * truth of the game: which rules shaped the answers?
 * A closed <details>, so nobody sees it by accident.
 *
 * @param {string} prompt - the bot instruction (buildSystemPrompt)
 * @param {string} bot - name of the bot
 * @returns {string} HTML
 */
export function xrayBox(prompt, bot) {
  return `<details class="xray">
    <summary>${t("xray.open", { name: escapeHtml(bot) })}</summary>
    <p class="field-hint">${t("xray.hint")}</p>
    <pre class="xray-prompt">${escapeHtml(prompt)}</pre>
    <p>${t("xray.question")}</p>
  </details>`;
}
