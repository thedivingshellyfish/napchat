import { t } from "../i18n/t.js";

/**
 * Build the full instruction for the AI from one character card.
 *
 * A frame line ("this is your role") + card instruction + (if
 * chosen) one sentence for the temperament + (if on, the default)
 * answer in plain language + (if given) the support services of the
 * region + "stay in your role" + the safety rule.
 *
 * The frame and the reminder near the end help models that like to
 * slip back into "helpful assistant" (tested with Gemini): the role
 * comes first and is named again late, where models look most.
 *
 * The safety rule is always added, last, so no card can switch it
 * off: in real need the bot leaves its role and points to the
 * workshop leader (and the support services, if there are any). It
 * never makes up phone numbers or addresses. The x-ray view shows it,
 * like everything else the bot reads.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup (for the support services)
 * @returns {string} system prompt
 */
export function buildSystemPrompt(card, config) {
  const parts = [t("prompt.roleStart"), card.prompt.trim()];
  if (card.temper && card.temper !== "none") {
    parts.push(t(`temper.prompt.${card.temper}`));
  }
  if (config.settings.plain) parts.push(t("prompt.plain"));
  const support = config.settings.support.trim();
  if (support) parts.push(`${t("prompt.support")}\n${support}`);
  parts.push(t("prompt.roleKeep"), t("prompt.safety"));
  return parts.filter(Boolean).join("\n\n");
}
