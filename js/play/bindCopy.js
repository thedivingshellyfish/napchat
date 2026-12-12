import { t } from "../i18n/t.js";
import { copyText } from "../util/copyText.js";
import { buildCopyPrompt } from "../config/buildCopyPrompt.js";
import { showStatus } from "../creator/showStatus.js";

/**
 * Make the buttons "copy bot instruction" and "copy reminder" work.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup
 */
export function bindCopy(card, config) {
  const button = document.querySelector('[data-action="copy-prompt"]');
  if (!button) return;
  button.addEventListener("click", async () => {
    const ok = await copyText(buildCopyPrompt(card, config));
    showStatus(t(ok ? "play.copied" : "play.copyFailed"));
  });
  const remind = document.querySelector('[data-action="copy-reminder"]');
  remind?.addEventListener("click", async () => {
    const ok = await copyText(t("prompt.reminder"));
    showStatus(t(ok ? "play.reminderCopied" : "play.copyFailed"));
  });
}
