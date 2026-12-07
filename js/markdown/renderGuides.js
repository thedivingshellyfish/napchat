import { t } from "../i18n/t.js";
import { escapeHtml } from "./escapeHtml.js";

/**
 * Tabs around several step guides, e.g. one for Windows, one for
 * macOS, one for Linux (":::guides" with ":::guide" inside).
 *
 * The tabs are real buttons (ARIA tabs pattern); js/views/
 * bindGuides.js makes them work and picks the reader's system. Until
 * then, and when printing, all guides show one after another.
 *
 * @param {string} arg - not used
 * @param {string[]} inner - Markdown lines with :::guide blocks
 * @param {Function} renderBlocks - the block renderer
 * @param {object} ctx - render context
 * @returns {string} HTML
 */
export function renderGuides(arg, inner, renderBlocks, ctx) {
  const tabs = inner.filter((line) => /^:::guide\s/.test(line))
    .map((line) => {
      const [, id, label] = line.match(/^:::guide\s+([\w-]+)\s*(.*)$/);
      return `<button type="button" role="tab" id="tab-guide-${id}"
        aria-controls="guide-${id}" aria-selected="false"
        tabindex="-1" data-os="${id}">${escapeHtml(label || id)}</button>`;
    }).join("");
  return `<div class="guides">
    <div class="guide-tabs" role="tablist"
      aria-label="${t("guide.system")}">${tabs}</div>
    ${renderBlocks(inner, { ...ctx, inGuides: true })}
  </div>`;
}
