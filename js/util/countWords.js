/**
 * How often do the given words or phrases appear in a text?
 * Whole words only ("cry" does not count in "crystal"); \p{L} means
 * any letter, also ä, ö, ü, ß. Case does not matter.
 *
 * @param {string} text - any text
 * @param {string[]} words - words or short phrases to look for
 * @returns {number} number of hits, all words together
 */
export function countWords(text, words) {
  const lower = text.toLowerCase();
  return words.map((w) => w.trim().toLowerCase()).filter(Boolean)
    .reduce((sum, word) => {
      const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?<!\\p{L})${safe}(?!\\p{L})`, "gu");
      return sum + (lower.match(re) || []).length;
    }, 0);
}
