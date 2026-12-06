import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * Who wrote how much? Two bars (you / the bot) on the same scale,
 * each with its name and number written next to it, so the colour is
 * never the only hint (WCAG 1.4.1). Colours: scss/_report.scss.
 *
 * @param {object} stats - from chatStats
 * @param {{user: string, bot: string}} names - who is who
 * @returns {string} HTML
 */
export function shareBars(stats, names) {
  const max = Math.max(1, stats.userWords, stats.botWords);
  const row = (who, name, words, messages) => {
    const label = escapeHtml(name);
    const width = Math.max(2, Math.round((words / max) * 100));
    const text = t("report.wordsIn", { words: String(words),
      messages: String(messages) });
    return `<li class="bar-row" title="${label}: ${text}">
      <span class="bar-label">${label}</span>
      <span class="bar-track" aria-hidden="true"><span
        class="bar-fill bar-fill--${who}" style="width:${width}%">
        </span></span>
      <span class="bar-value">${text}</span></li>`;
  };
  return `<ol class="bar-list bar-list--share"
    aria-label="${t("report.shareTitle")}">
    ${row("user", names.user, stats.userWords, stats.userMessages)}
    ${row("bot", names.bot, stats.botWords, stats.botMessages)}</ol>`;
}
