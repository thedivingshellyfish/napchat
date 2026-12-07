import { t } from "../i18n/t.js";

/**
 * What the group just wrote, as a cue for the avatar cat:
 * "thanks" (it purrs), "hello" (it waves), "question" (it tilts its
 * head) or "" (nothing special). Word lists: UI keys cue.words.*.
 *
 * @param {string} text - the group's message
 * @returns {"thanks"|"hello"|"question"|""} cue
 */
export function guessCue(text) {
  const lower = text.toLowerCase();
  // Whole words only, like guessMood. \p{L} = any letter.
  const found = (word) => {
    const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<!\\p{L})${safe}(?!\\p{L})`, "u").test(lower);
  };
  const has = (key) => t(key).split(",").map((w) => w.trim())
    .filter(Boolean).some(found);
  if (has("cue.words.thanks")) return "thanks";
  if (has("cue.words.hello")) return "hello";
  if (text.trim().endsWith("?")) return "question";
  return "";
}
