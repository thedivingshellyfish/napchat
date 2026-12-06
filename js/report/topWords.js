import { wordsOf } from "./wordsOf.js";

/**
 * The words used most often in a chat, without little filler words
 * ("the", "und" …; list in ui.md: report.stopWords) and without
 * words shorter than three letters.
 *
 * @param {object[]} messages - chat messages { role, text }
 * @param {string[]} stop - filler words to leave out
 * @param {number} [max=10] - how many words
 * @returns {{word: string, count: number}[]} most frequent first
 */
export function topWords(messages, stop, max = 10) {
  const skip = new Set(stop.map((w) => w.trim().toLowerCase()));
  const counts = new Map();
  for (const m of messages) {
    for (const word of wordsOf(m.text)) {
      if (word.length < 3 || skip.has(word)) continue;
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }
  return [...counts].map(([word, count]) => ({ word, count }))
    .filter((w) => w.count > 1)
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, max);
}
