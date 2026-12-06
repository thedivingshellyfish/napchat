import { countWords } from "../util/countWords.js";
import { wordsOf } from "./wordsOf.js";
import { topWords } from "./topWords.js";
import { countQuestions } from "./countQuestions.js";
import { wordList } from "./wordList.js";

/**
 * Simple numbers about a chat, for the evaluation. Only counting –
 * no judging, nothing leaves the device.
 *
 * @param {object[]} messages - chat messages { role, text, mood }
 * @returns {object} counts, longest own message, top words, moods
 */
export function chatStats(messages) {
  const mine = messages.filter((m) => m.role === "user");
  const bot = messages.filter((m) => m.role === "assistant");
  const words = (list) => list.reduce((n, m) => n + wordsOf(m.text)
    .length, 0);
  const longest = mine.reduce((best, m) =>
    (wordsOf(m.text).length > wordsOf(best?.text || "").length
      ? m : best), null);
  return {
    userMessages: mine.length,
    botMessages: bot.length,
    userWords: words(mine),
    botWords: words(bot),
    longest: longest ? { text: longest.text,
      words: wordsOf(longest.text).length } : null,
    questions: bot.reduce((n, m) => n + countQuestions(m.text), 0),
    flattery: bot.reduce((n, m) =>
      n + countWords(m.text, wordList("report.flatteryWords")), 0),
    top: topWords(messages, wordList("report.stopWords")),
    moods: bot.map((m) => m.mood).filter(Boolean),
  };
}
