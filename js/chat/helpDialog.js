import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * The "Stop / help" window of the chat. It opens on top of the chat
 * (a real <dialog>: focus stays inside, Escape closes it), so the
 * chat pauses. It shows the support services from the creator, or a
 * general hint if there are none.
 *
 * @param {string} support - settings.support (plain text, may be "")
 * @returns {string} HTML
 */
export function helpDialog(support) {
  const where = support.trim()
    ? `<p class="help-support">${escapeHtml(support.trim())}</p>`
    : `<p>${t("help.fallback")}</p>`;
  return `<dialog class="help-dialog" id="chat-help"
    aria-labelledby="help-title">
    <h2 id="help-title">${t("help.title")}</h2>
    <p>${t("help.text")}</p>
    <h3>${t("help.whereTitle")}</h3>
    ${where}
    <form method="dialog" class="button-row">
      <button class="button" value="close">${t("help.back")}</button>
    </form>
  </dialog>`;
}
