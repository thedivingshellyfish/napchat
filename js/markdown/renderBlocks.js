import { isBlockStart } from "./isBlockStart.js";
import { takeFence } from "./takeFence.js";
import { takeQuote } from "./takeQuote.js";
import { takeTable } from "./takeTable.js";
import { takeList } from "./takeList.js";
import { takeHeading } from "./takeHeading.js";
import { takeParagraph } from "./takeParagraph.js";
import { skipComment } from "./skipComment.js";
import { takeContainer } from "./takeContainer.js";

/**
 * Turn Markdown lines into HTML, block by block.
 *
 * Supports the small set napchat needs: headings, paragraphs, lists,
 * tables, quotes, code blocks, lines (---) and comments – and a few
 * containers (":::guide", ":::window" …, see takeContainer).
 *
 * @param {string[]} lines - Markdown lines
 * @param {object} ctx - shared context { headings, ids, label }
 * @returns {string} HTML
 */
export function renderBlocks(lines, ctx) {
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const next = lines[i + 1] || "";
    let part = null;
    if (line.trim() === "") { i += 1; continue; }
    if (/^<!--/.test(line)) { i = skipComment(lines, i); continue; }
    if (/^#{1,6}\s/.test(line)) {
      html += takeHeading(line, ctx); i += 1; continue;
    }
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      html += "<hr>"; i += 1; continue;
    }
    if (/^:::[\w-]/.test(line)) {
      part = takeContainer(lines, i, renderBlocks, ctx);
    } else if (/^```/.test(line)) part = takeFence(lines, i);
    else if (/^>/.test(line)) part = takeQuote(lines, i, renderBlocks, ctx);
    else if (isBlockStart(line, next) && /^\|/.test(line)) {
      part = takeTable(lines, i, ctx);
    } else if (/^\s*([-*]|\d+\.)\s/.test(line)) part = takeList(lines, i);
    else part = takeParagraph(lines, i);
    html += part.html;
    i = part.next;
  }
  return html;
}
