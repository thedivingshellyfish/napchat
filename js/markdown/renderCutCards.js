import { renderInline } from "./renderInline.js";

/**
 * Cards to print and cut out (":::cut Title"): every list item of
 * the inside becomes one card with a dashed cut line. On screen a
 * simple grid; on paper the cards stay whole (no page break inside).
 *
 * @param {string} arg - title above the cards ("" for none)
 * @param {string[]} inner - Markdown lines, one list item per card
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderCutCards(arg, inner, renderBlocks, ctx) {
  const title = arg ? `<p class="cut-title"><span aria-hidden="true">✂️
    </span> ${renderInline(arg)}</p>` : "";
  return `<div class="cut-cards">${title}${renderBlocks(inner, ctx)}
    </div>`;
}
