import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { CHECKS } from "./loadReport.js";

/**
 * The mirror: statements the group ticks if they are true for their
 * chat, and a box for their own thoughts. Nothing is right or wrong.
 * The group name field only shows if the creator allows it.
 *
 * @param {object} report - from loadReport
 * @param {boolean} askGroup - show the group name field
 * @returns {string} HTML
 */
export function reflectionForm(report, askGroup) {
  const group = askGroup ? `<div class="field">
      <label for="r-group">${t("report.groupName")}</label>
      <p class="field-hint" id="r-group-hint">${t("report.groupHint")}</p>
      <input id="r-group" name="group" maxlength="60" autocomplete="off"
        aria-describedby="r-group-hint" value="${escapeHtml(report.group)}">
    </div>` : "";
  const checks = Array.from({ length: CHECKS }, (_, k) => `<li>
    <input type="checkbox" id="r-check-${k}" name="check" value="${k}"
      ${report.checks[k] ? "checked" : ""}>
    <label for="r-check-${k}">${t(`report.check.${k + 1}`)}</label></li>`);
  return `<form id="report-form" class="report-form">
    ${group}
    <fieldset><legend>${t("report.mirrorTitle")}</legend>
      <p class="field-hint">${t("report.mirrorHint")}</p>
      <ul class="check-list">${checks.join("")}</ul></fieldset>
    <div class="field"><label for="r-notes">${t("report.notes")}</label>
      <textarea id="r-notes" name="notes" rows="4" maxlength="2000">${
        escapeHtml(report.notes)}</textarea></div>
  </form>`;
}
