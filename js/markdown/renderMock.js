import { t } from "../i18n/t.js";
import { renderInline } from "./renderInline.js";

/**
 * A drawing of a window or dialog, as help for a step: "this is
 * roughly what you will see". Not a screenshot – the words come from
 * the Markdown (so they can be translated) and the look follows the
 * day / night theme. [[!Button]] marks what to click.
 *
 * @param {string} arg - the window's title
 * @param {string[]} inner - Markdown lines of the window's content
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderMock(arg, inner, renderBlocks, ctx) {
  const title = renderInline(arg);
  return `<figure class="mock-window">
    <figcaption class="mock-bar"><span class="visually-hidden">${
      t("guide.mock")}: </span><span class="mock-dots"
      aria-hidden="true"></span>${title}</figcaption>
    <div class="mock-body">${renderBlocks(inner, ctx)}</div>
  </figure>`;
}
