import { t } from "../i18n/t.js";

/** A small picture for each mood (the word says it too). */
const ICONS = { happy: "😊", open: "🤔", surprised: "😮", sad: "😢",
  sleep: "😴" };

/**
 * The cat's mood as words, e.g. "😊 Happy" – so nobody has to read
 * it from the face alone (WCAG 1.1.1, 1.4.1). Faces that only last a
 * moment (licking, yawning) give "" and the label stays as it is.
 *
 * @param {string} mood - face of the cat
 * @returns {string} text, or ""
 */
export function moodLabel(mood) {
  if (!ICONS[mood]) return "";
  return `${ICONS[mood]} ${t(`avatar.mood.${mood}`)}`;
}
