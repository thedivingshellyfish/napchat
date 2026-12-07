import { t } from "../i18n/t.js";
import { escapeHtml } from "./escapeHtml.js";
import { renderInline } from "./renderInline.js";

/**
 * A step-by-step guide as a gallery: one card per step ("### Title"
 * starts a step), swiped or moved with "Back / Next" like the method
 * gallery on the start page. js/views/bindGuides.js makes the
 * buttons, the dots and "Step 2 of 6" work.
 *
 * Inside ":::guides" each guide is one tab panel.
 *
 * @param {string} arg - "<id> <label>", e.g. "windows 🪟 Windows"
 * @param {string[]} inner - Markdown lines of the steps
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context (inGuides: part of tabs)
 * @returns {string} HTML
 */
export function renderGuide(arg, inner, renderBlocks, ctx) {
  const [, id = "steps", label = ""] = arg.match(/^([\w-]+)\s*(.*)$/)
    || [];
  const steps = [];
  for (const line of inner) {
    if (/^###\s/.test(line)) {
      steps.push({ title: line.replace(/^###\s+/, ""), lines: [] });
    } else if (steps.length) {
      steps.at(-1).lines.push(line);
    }
  }
  const total = String(steps.length);
  const cards = steps.map((step, k) => {
    const n = String(k + 1);
    return `<li class="step-card" id="guide-${id}-${n}"
      aria-label="${t("guide.stepOf", { n, total })}">
      <p class="step-number" aria-hidden="true">${n}</p>
      <h3>${renderInline(step.title)}</h3>
      ${renderBlocks(step.lines, ctx)}
    </li>`;
  }).join("");
  const dots = steps.map((step, k) => `<button type="button"
      class="step-dot" data-step-dot="${k}" aria-label="${
      t("guide.goTo", { n: String(k + 1) })}: ${
      escapeHtml(step.title.replace(/[*_`]/g, ""))}"></button>`)
    .join("");
  const panel = ctx.inGuides
    ? `role="tabpanel" id="guide-${id}" aria-labelledby="tab-guide-${id}"`
    : `id="guide-${id}"`;
  const title = !ctx.inGuides && label
    ? `<p class="guide-title">${escapeHtml(label)}</p>` : "";
  return `<section class="guide" ${panel} data-guide="${id}">
    ${title}
    <div class="guide-head">
      <p class="guide-status" aria-live="polite">${
        t("guide.stepOf", { n: "1", total })}</p>
      <div class="gallery-buttons">
        <button type="button" class="icon-button" data-guide-move="-1"
          aria-label="${t("guide.prev")}">
          <span aria-hidden="true">←</span></button>
        <button type="button" class="icon-button" data-guide-move="1"
          aria-label="${t("guide.next")}">
          <span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div class="guide-track" tabindex="0" role="region"
      aria-label="${escapeHtml(label || t("guide.steps"))}">
      <ol class="guide-list">${cards}</ol>
    </div>
    <div class="step-dots">${dots}</div>
  </section>`;
}
