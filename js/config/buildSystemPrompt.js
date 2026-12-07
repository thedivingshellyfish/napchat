import { t } from "../i18n/t.js";

/**
 * Build the full instruction for the AI from one character card.
 *
 * Card instruction + (if chosen) one sentence for the temperament +
 * (if given) the support services of the region, so every bot can
 * point to real help.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup (for the support services)
 * @returns {string} system prompt
 */
export function buildSystemPrompt(card, config) {
  const parts = [card.prompt.trim()];
  if (card.temper && card.temper !== "none") {
    parts.push(t(`temper.prompt.${card.temper}`));
  }
  const support = config.settings.support.trim();
  if (support) parts.push(`${t("prompt.support")}\n${support}`);
  return parts.filter(Boolean).join("\n\n");
}
