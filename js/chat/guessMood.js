import { t } from "../i18n/t.js";

/**
 * Guess how the bot "feels" from its answer, so the avatar can react.
 * Simple and open: word lists in content/<lang>/ui.md (mood.words.*).
 *
 * @param {string} text - the bot's answer
 * @returns {"happy"|"open"|"surprised"|"sad"} mood
 */
export function guessMood(text) {
  const lower = text.toLowerCase();
  // Whole words only: "cry" must not match "crystal", "sad" not
  // "Sadie". \p{L} = any letter, also ä, ö, ü, ß.
  const found = (word) => {
    const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<!\\p{L})${safe}(?!\\p{L})`, "u").test(lower);
  };
  const has = (key) => t(key).split(",").map((w) => w.trim())
    .filter(Boolean).some(found);
  if (has("mood.words.sad")) return "sad";
  if (has("mood.words.surprised") || (text.match(/!/g) || []).length > 2) {
    return "surprised";
  }
  if (text.trim().endsWith("?")) return "open";
  return "happy";
}
