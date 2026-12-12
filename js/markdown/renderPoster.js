/**
 * A card to read out or hang up (":::poster"): a framed box with big
 * text that fills one A4 page on paper when it stands alone.
 *
 * @param {string} arg - not used (the inside has its own heading)
 * @param {string[]} inner - Markdown lines
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderPoster(arg, inner, renderBlocks, ctx) {
  return `<div class="poster">${renderBlocks(inner, ctx)}</div>`;
}
