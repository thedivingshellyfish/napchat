/**
 * Does a new block (heading, list, table, ...) start on this line?
 *
 * Used to know where a paragraph ends.
 *
 * @param {string} line - current line
 * @param {string} [next=""] - the line after it
 * @returns {boolean}
 */
export function isBlockStart(line, next = "") {
  return (
    /^#{1,6}\s/.test(line) ||
    /^```/.test(line) ||
    /^:::/.test(line) ||
    /^>/.test(line) ||
    /^\s*([-*]|\d+\.)\s/.test(line) ||
    /^(-{3,}|\*{3,})\s*$/.test(line) ||
    /^<!--/.test(line) ||
    (/^\|/.test(line) && /^\|?\s*:?-{3,}/.test(next))
  );
}
