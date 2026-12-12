import { renderGuides } from "./renderGuides.js";
import { renderGuide } from "./renderGuide.js";
import { renderMock } from "./renderMock.js";
import { renderProblem } from "./renderProblem.js";
import { renderCutCards } from "./renderCutCards.js";
import { renderPoster } from "./renderPoster.js";
import { renderPageBreak } from "./renderPageBreak.js";

/** The containers napchat knows (name → renderer). */
const KINDS = {
  guides: renderGuides,
  guide: renderGuide,
  window: renderMock,
  problem: renderProblem,
  cut: renderCutCards,
  poster: renderPoster,
  newpage: renderPageBreak,
};

/**
 * Read a container block between ":::name text" and ":::".
 *
 *   :::guide windows 🪟 Windows     step gallery (### = one step)
 *   :::guides                        tabs around several :::guide
 *   :::window Title                  drawing of a window ([[!Button]])
 *   :::problem 🚪 Port 8000 is busy  a fold-out help card
 *   :::cut Hint cards                cards to cut out (list items)
 *   :::poster                        a card to read out / hang up
 *   :::newpage                       paper: a new page starts here
 *
 * Containers can sit inside each other; the inside is Markdown.
 * An unknown name is shown as normal text.
 *
 * @param {string[]} lines - all lines
 * @param {number} start - index of the opening ":::" line
 * @param {Function} renderBlocks - the block renderer (for the inside)
 * @param {object} ctx - render context
 * @returns {{html: string, next: number}}
 */
export function takeContainer(lines, start, renderBlocks, ctx) {
  const [, name, arg] = lines[start].match(/^:::([\w-]+)\s*(.*)$/);
  const inner = [];
  let depth = 1;
  let i = start + 1;
  for (; i < lines.length; i += 1) {
    if (/^:::[\w-]/.test(lines[i])) depth += 1;
    else if (/^:::\s*$/.test(lines[i])) depth -= 1;
    if (depth === 0) break;
    inner.push(lines[i]);
  }
  const render = KINDS[name];
  const html = render ? render(arg.trim(), inner, renderBlocks, ctx)
    : renderBlocks(inner, ctx);
  return { html, next: i + 1 };
}
