import { t } from "../i18n/t.js";
import { PROMPT_EXAMPLES } from "./promptExamples.js";

/** The four questions a good bot instruction answers. */
const QUESTIONS = ["who", "how", "what", "stay"];

/**
 * A "Tips and examples" box under a card's bot instruction: four
 * questions that make a good instruction, and examples that one
 * click puts into the field (only if the field is empty, else at
 * the end).
 *
 * @param {number} i - card position
 * @returns {string} HTML
 */
export function promptTips(i) {
  const questions = QUESTIONS.map((id) => `<li><strong>${
    t(`creator.tips.${id}`)}</strong> ${t(`creator.tips.${id}Text`)}
    </li>`).join("");
  const examples = PROMPT_EXAMPLES.map((id) => {
    const name = t(`creator.example.${id}.name`);
    return `<li class="prompt-example">
      <p><strong>${name}</strong> – ${t(`creator.example.${id}.about`)}</p>
      <blockquote>${t(`creator.example.${id}.text`)}</blockquote>
      <button type="button" class="button button--ghost button--small"
        data-example="${id}" data-for="c-card${i}-prompt"
        aria-label="${t("creator.exampleUseLabel", { name })}">
        ${t("creator.exampleUse")}</button></li>`;
  }).join("");
  return `<details class="prompt-tips">
    <summary><span aria-hidden="true">💡</span>
      ${t("creator.tips.summary")}</summary>
    <p>${t("creator.tips.lead")}</p>
    <ol>${questions}</ol>
    <p>${t("creator.tips.examples")}</p>
    <ul class="prompt-examples">${examples}</ul>
  </details>`;
}
