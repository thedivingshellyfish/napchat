import { t } from "../i18n/t.js";

/** A face for each mood the avatar showed (see js/chat/guessMood). */
const FACES = { happy: "😊", open: "🤔", surprised: "😮", sad: "😢",
  sleep: "😴" };

/**
 * The avatar's moods during the chat, answer by answer, as a row of
 * faces with words (the words are read out, the faces are skipped).
 *
 * @param {string[]} moods - one mood per bot answer
 * @returns {string} HTML
 */
export function moodRow(moods) {
  if (!moods.length) return `<p>${t("report.noMoods")}</p>`;
  const items = moods.map((m, k) => `<li class="mood-step"
    title="${t("report.answerN", { n: String(k + 1) })}">
    <span aria-hidden="true">${FACES[m] || "🐱"}</span>
    <span class="mood-word">${t(`avatar.mood.${m}`)}</span></li>`);
  return `<ol class="mood-row">${items.join("")}</ol>`;
}
