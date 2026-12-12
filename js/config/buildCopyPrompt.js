import { t } from "../i18n/t.js";
import { buildSystemPrompt } from "./buildSystemPrompt.js";

/**
 * The text groups copy into a chat app (mode "without connection").
 *
 * There it arrives as a normal first message, not as a fixed system
 * instruction, so chat apps like Gemini easily answer as "helpful
 * assistant" and drop the role. An opening line ("this is a role
 * play, from now on you are only this role") and a closing line
 * ("answer with a short greeting in your role") make the role start
 * right away.
 *
 * @param {object} card - character card
 * @param {object} config - whole setup
 * @returns {string} text to copy
 */
export function buildCopyPrompt(card, config) {
  return [t("prompt.copyStart"), buildSystemPrompt(card, config),
    t("prompt.copyEnd")].join("\n\n");
}
