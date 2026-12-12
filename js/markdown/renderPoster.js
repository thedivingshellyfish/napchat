/**
 * A card to read out or hang up (":::poster", or ":::poster page"
 * for one that fills a whole A4 page on paper).
 *
 * @param {string} arg - "page" for a full page on paper, else ""
 * @param {string[]} inner - Markdown lines
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderPoster(arg, inner, renderBlocks, ctx) {
  const page = arg === "page" ? " poster--page" : "";
  return `<div class="poster${page}">${renderBlocks(inner, ctx)}</div>`;
}
