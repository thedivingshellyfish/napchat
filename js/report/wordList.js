import { state } from "../app/state.js";

/**
 * A comma list from ui.md (e.g. report.stopWords) in the current
 * language AND in English. A chat can be in another language than
 * the page, so both lists count.
 *
 * @param {string} key - UI key of the list
 * @returns {string[]} words, trimmed, without doubles
 */
export function wordList(key) {
  const both = `${state.strings[key] || ""},${state.fallback[key] || ""}`;
  return [...new Set(both.split(",").map((w) => w.trim().toLowerCase())
    .filter(Boolean))];
}
