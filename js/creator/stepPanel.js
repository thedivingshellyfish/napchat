import { t } from "../i18n/t.js";
import { CREATOR_STEPS } from "./creatorSteps.js";

/**
 * One step of the creator as a panel. Only the open step shows; at
 * the bottom "Back" and "Next" lead to the neighbour steps.
 *
 * @param {string} id - step id, see creatorSteps.js
 * @param {string} inner - the fields of the step (HTML)
 * @param {string} open - id of the open step
 * @returns {string} HTML
 */
export function stepPanel(id, inner, open) {
  const k = CREATOR_STEPS.indexOf(id);
  const prev = CREATOR_STEPS[k - 1];
  const next = CREATOR_STEPS[k + 1];
  const go = (to, dir) => `<button type="button"
    class="button ${dir < 0 ? "button--ghost" : ""}"
    data-step-go="${to}">${dir < 0 ? '<span aria-hidden="true">←</span> '
      : ""}${t(dir < 0 ? "creator.back" : "creator.next",
      { step: t(`creator.step.${to}`) })}${dir > 0
      ? ' <span aria-hidden="true">→</span>' : ""}</button>`;
  return `<section class="panel creator-step" data-creator-step="${id}"
    aria-labelledby="c-step-${id}" ${id === open ? "" : "hidden"}>
    <h2 id="c-step-${id}" tabindex="-1"><span class="step-nr"
      aria-hidden="true">${k + 1}</span> ${t(`creator.step.${id}`)}</h2>
    <p>${t(`creator.stepText.${id}`)}</p>
    ${inner}
    <div class="step-footer">${prev ? go(prev, -1) : "<span></span>"}
      ${next ? go(next, 1) : ""}</div>
  </section>`;
}
