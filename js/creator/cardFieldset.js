import { t } from "../i18n/t.js";
import { CARD_COLORS } from "../config/cardColors.js";
import { MAX_CARDS } from "../config/maxCards.js";
import { fieldText } from "./fieldText.js";
import { dotSwatches } from "../avatar/dotSwatches.js";
import { PROMPT_SNIPPETS } from "./promptSnippets.js";
import { TEMPERAMENTS } from "../config/temperaments.js";
import { fieldRadios } from "./fieldRadios.js";
import { promptTips } from "./promptTips.js";

/**
 * The fields of character card i: name, short text, colour (dots),
 * temperament (shapes the bot and its cat), bot instruction with
 * building blocks, tips and examples, a preview of what the AI reads,
 * and the card actions (copy, remove).
 *
 * @param {object} card - character card
 * @param {number} i - card position
 * @param {boolean} [hidden=false] - closed card
 * @param {number} [count=1] - number of cards (for copy / remove)
 * @returns {string} HTML
 */
export function cardFieldset(card, i, hidden = false, count = 1) {
  const n = String(i + 1);
  const colors = CARD_COLORS.map((c) =>
    ({ id: c.id, value: c.value, label: t("color." + c.id) }));
  const snippets = PROMPT_SNIPPETS.map((id) => `<button type="button"
      class="chip-button snippet" data-snippet="${id}"
      data-for="c-card${i}-prompt">+ ${t(`creator.snippet.${id}`)}
      </button>`).join("");
  const tempers = TEMPERAMENTS.map((x) => ({ value: x.id,
    label: `<span aria-hidden="true">${x.icon}</span> ${
      t(`temper.${x.id}`)}` }));
  const copy = count < MAX_CARDS ? `<button type="button"
      class="button button--ghost button--small" data-card-copy>
      ${t("creator.copyCard")}</button>` : "";
  const remove = count > 1 ? `<button type="button"
      class="button button--danger button--small" data-card-remove>
      ${t("creator.removeCard")}</button>` : "";
  return `<fieldset class="card-fieldset" data-card="${i}"
    ${hidden ? "hidden" : ""}>
    <legend>${t("creator.cardN", { n })}</legend>
    <div class="card-row">
      ${fieldText({ id: `c-card${i}-name`, label: t("creator.cardName"),
        value: card.name, max: 40 })}
      ${dotSwatches(`c-card${i}-color`, t("creator.cardColor"), colors,
        card.color)}
    </div>
    ${fieldText({ id: `c-card${i}-desc`, label: t("creator.cardDesc"),
      value: card.description, rows: 2, max: 400,
      hint: t("creator.cardDescHint") })}
    ${fieldRadios(`c-card${i}-temper`, t("creator.temper"), tempers,
      card.temper || "none")}
    <p class="field-hint">${t("creator.temperHint")}</p>
    ${fieldText({ id: `c-card${i}-prompt`, label: t("creator.cardPrompt"),
      value: card.prompt, rows: 7, max: 6000,
      hint: t("creator.cardPromptHint") })}
    <div class="snippets" role="group"
      aria-label="${t("creator.snippetsLabel")}">
      <span class="field-hint">${t("creator.snippetsLabel")}:</span>
      ${snippets}</div>
    ${promptTips(i)}
    <details class="prompt-preview" data-preview="${i}">
      <summary>${t("creator.preview")}</summary>
      <p class="field-hint">${t("creator.previewHint")}</p>
      <pre class="xray-prompt"></pre></details>
    <div class="card-actions">${copy}${remove}</div>
  </fieldset>`;
}
