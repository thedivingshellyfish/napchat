import { renderInline } from "./renderInline.js";
import { slugify } from "./slugify.js";

/**
 * A fold-out help card for "If something is stuck": the title says
 * what you see (the symptom), the inside why and what to do.
 * A real <details> element: works with keyboard and screen readers,
 * also without JavaScript.
 *
 * @param {string} arg - the symptom, e.g. "🚪 Port 8000 is busy"
 * @param {string[]} inner - Markdown lines (cause, steps, pictures)
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderProblem(arg, inner, renderBlocks, ctx) {
  const id = `problem-${slugify(arg) || "help"}`;
  return `<details class="problem" id="${id}">
    <summary>${renderInline(arg)}</summary>
    <div class="problem-body">${renderBlocks(inner, ctx)}</div>
  </details>`;
}
