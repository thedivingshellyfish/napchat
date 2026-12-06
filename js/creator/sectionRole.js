import { t } from "../i18n/t.js";
import { fieldText } from "./fieldText.js";

/**
 * Step "Role card": the made-up person everybody chats as.
 *
 * @param {object} config - current setup
 * @returns {string} HTML (inside the step panel)
 */
export function sectionRole(config) {
  return `${fieldText({ id: "c-role-name", label: t("creator.roleName"),
      value: config.role.name, max: 40 })}
    ${fieldText({ id: "c-role-text", label: t("creator.roleText"),
      value: config.role.text, rows: 8, max: 4000,
      hint: t("creator.markdownHint") })}`;
}
