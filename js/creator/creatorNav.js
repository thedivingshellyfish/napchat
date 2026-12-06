import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { CREATOR_STEPS } from "./creatorSteps.js";

/**
 * The step list on the left of the creator. Each step shows a short
 * summary of what is filled in, so the whole setup is visible at a
 * glance without scrolling. The open step has aria-current="step".
 *
 * @param {object} config - current setup
 * @param {string} open - id of the open step
 * @returns {string} HTML (the <ol>; the <nav> is in viewCreator)
 */
export function creatorNav(config, open) {
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  const n = config.cards.length;
  const sums = {
    start: config.title || t("creator.sum.noTitle"),
    role: config.role.name || t("creator.sum.noRole"),
    cards: t(n === 1 ? "creator.sum.card" : "creator.sum.cards",
      { n: String(n) }),
    ai: preset ? preset.name : "",
    share: t("creator.sum.share"),
  };
  const items = CREATOR_STEPS.map((id, k) => `<li><button type="button"
      class="creator-nav-step" data-step-go="${id}"
      ${id === open ? 'aria-current="step"' : ""}>
      <span class="step-nr" aria-hidden="true">${k + 1}</span>
      <span class="creator-nav-text">
        <span class="creator-nav-title">${t(`creator.step.${id}`)}</span>
        <span class="creator-nav-sum">${escapeHtml(sums[id])}</span>
      </span></button></li>`).join("");
  return `<ol class="creator-nav-list">${items}</ol>`;
}
