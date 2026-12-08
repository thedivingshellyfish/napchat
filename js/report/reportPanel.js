import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { chatStats } from "./chatStats.js";
import { barList } from "./barList.js";
import { shareBars } from "./shareBars.js";
import { moodRow } from "./moodRow.js";
import { footprintBox } from "./footprintBox.js";
import { reflectionForm } from "./reflectionForm.js";
import { printChat } from "./printChat.js";
import { xrayBox } from "../chat/xrayBox.js";

import { endWorkshopBox } from "../app/endWorkshopBox.js";
/**
 * The evaluation after the chat: what was it about? In plain words
 * and simple pictures, only for reflection – no marks, no ranking.
 * Can be printed or saved as an A4 PDF.
 *
 * @param {object} config - setup (title, settings)
 * @param {object[]} messages - the chat
 * @param {{user: string, bot: string}} names - who is who
 * @param {object} report - the group's notes (loadReport)
 * @param {boolean} local - the AI runs on this computer
 * @param {string} prompt - the hidden bot instruction (x-ray view)
 * @returns {string} HTML
 */
export function reportPanel(config, messages, names, report, local,
  prompt) {
  const s = chatStats(messages);
  const bot = escapeHtml(names.bot);
  const empty = messages.length ? "" : `<p class="note">${t(
    "report.empty")}</p>`;
  const longest = s.longest ? `<blockquote class="report-quote">${
    escapeHtml(s.longest.text)}</blockquote><p>${t("report.longestWords",
    { n: String(s.longest.words) })}</p>` : `<p>—</p>`;
  const words = s.top.length ? barList(s.top.map((w) => ({
    label: w.word, value: w.count })), t("report.wordsTitle"))
    : `<p>${t("report.fewWords")}</p>`;
  const group = report.group ? `<p class="report-group">${
    escapeHtml(report.group)}</p>` : "";
  return `<section class="panel report${report.withChat ? " with-chat"
    : ""}" aria-labelledby="report-title">
    <h2 id="report-title">${t("report.title", { name: bot })}</h2>
    ${group}<p>${t("report.intro")}</p>${empty}
    <div class="report-grid">
      <section class="report-card"><h3>${t("report.shareTitle")}</h3>
        ${shareBars(s, names)}</section>
      <section class="report-card"><h3>${t("report.wordsTitle")}</h3>
        ${words}</section>
      <section class="report-card"><h3>${t("report.botTitle",
        { name: bot })}</h3>
        <div class="footprint"><div class="stat-tile">
          <p class="stat-label">${t("report.questions")}</p>
          <p class="stat-value">${s.questions}</p></div>
        <div class="stat-tile"><p class="stat-label">${t(
          "report.flattery")}</p><p class="stat-value">${s.flattery}</p>
        </div></div>
        <p class="field-hint">${t("report.botHint")}</p></section>
      <section class="report-card"><h3>${t("report.moodTitle")}</h3>
        ${moodRow(s.moods)}</section>
      <section class="report-card report-wide"><h3>${t(
        "report.longestTitle")}</h3>${longest}</section>
      <section class="report-card report-wide">
        <h3>${t("xray.title")}</h3>${xrayBox(prompt, names.bot)}</section>
      <section class="report-card report-wide"><h3>${t(
        "report.footprintTitle")}</h3>${footprintBox(s.botMessages,
        local)}</section>
    </div>
    ${reflectionForm(report, config.settings.groupName)}
    ${printChat(messages, names, t("chat.title", { name: bot }))}
    <div class="button-row no-print">
      <label class="check-inline"><input type="checkbox" id="r-with-chat"
        ${report.withChat ? "checked" : ""}> ${t("report.withChat")}</label>
    </div>
    <div class="button-row no-print">
      <button type="button" class="button" data-report="print">
        ${t("report.print")}</button>
      <button type="button" class="button button--ghost" data-step="chat">
        ${t("report.backToChat")}</button>
    </div>
  </section>
  ${endWorkshopBox()}`;
}
