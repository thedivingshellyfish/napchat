import { t } from "../i18n/t.js";
import { loadConfig } from "../config/loadConfig.js";
import { makeEmptyConfig } from "../config/makeEmptyConfig.js";
import { sectionMethod } from "./sectionMethod.js";
import { sectionRole } from "./sectionRole.js";
import { sectionCards } from "./sectionCards.js";
import { sectionSettings } from "./sectionSettings.js";
import { sectionAi } from "./sectionAi.js";
import { sectionActions } from "./sectionActions.js";
import { bindCreator } from "./bindCreator.js";

/**
 * The creator: prepare a workshop in six steps.
 * Everything is saved automatically, only on this device.
 *
 * @returns {{title: string, html: string, bind: Function}}
 */
export function viewCreator() {
  const config = loadConfig() || makeEmptyConfig();
  const html = `
    <h1 id="page-title" tabindex="-1">${t("creator.heading")}</h1>
    <p class="lead">${t("creator.lead")}</p>
    <form id="creator" class="creator" novalidate>
      ${sectionMethod(config)}
      ${sectionRole(config)}
      ${sectionCards(config)}
      ${sectionSettings(config)}
      ${sectionAi(config)}
      ${sectionActions()}
    </form>
    <p id="page-status" class="status" role="status"></p>`;
  return { title: t("creator.heading"), html, bind: bindCreator };
}
