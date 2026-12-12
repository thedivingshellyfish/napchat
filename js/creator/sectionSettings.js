import { t } from "../i18n/t.js";
import { fieldCheck } from "./fieldCheck.js";
import { fieldText } from "./fieldText.js";

/**
 * Settings for the workshop day (part of the step "AI & settings"):
 * plain language for the bots (on by default), evaluation, group
 * name, design timer (minutes only show when the timer is on), the
 * support services of the region, and sheets to
 * print for the workshop (info for parents and schools, feedback).
 *
 * @param {object} config - current setup
 * @returns {string} HTML
 */
export function sectionSettings(config) {
  const s = config.settings;
  return `<h3>${t("creator.settingsTitle")}</h3>
    ${fieldCheck("c-plain", t("creator.plain"), s.plain)}
    <p class="field-hint">${t("creator.plainHint")}</p>
    ${fieldCheck("c-evaluation", t("creator.evaluation"), s.evaluation)}
    ${fieldCheck("c-groupname", t("creator.groupName"), s.groupName)}
    ${fieldCheck("c-timer", t("creator.timer"), s.timer)}
    <div class="timer-minutes" ${s.timer ? "" : "hidden"}>
      ${fieldText({ id: "c-minutes", label: t("creator.minutes"),
        value: String(s.minutes), type: "number",
        hint: t("creator.minutesHint") })}</div>
    ${fieldText({ id: "c-support", label: t("creator.support"),
      value: s.support, rows: 3, max: 1000,
      hint: t("creator.supportHint") })}
    <h4>${t("creator.sheetsTitle")}</h4>
    <p>${t("creator.sheetsText")}</p>
    <ul class="sheet-links">
      <li><a href="#/page/info-parents">${t("creator.sheetParents")}</a></li>
      <li><a href="#/page/info-school">${t("creator.sheetSchool")}</a></li>
      <li><a href="#/page/feedback">${t("creator.sheetFeedback")}</a></li>
      <li><a href="#/page/agreements">${t("creator.sheetAgreements")}</a>
        </li>
    </ul>`;
}
