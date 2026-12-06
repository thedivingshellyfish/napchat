import { t } from "../i18n/t.js";
import { sessionGet } from "../util/sessionGet.js";
import { loadConfig } from "../config/loadConfig.js";
import { makeEmptyConfig } from "../config/makeEmptyConfig.js";
import { CREATOR_STEPS } from "./creatorSteps.js";
import { creatorNav } from "./creatorNav.js";
import { stepPanel } from "./stepPanel.js";
import { sectionMethod } from "./sectionMethod.js";
import { sectionRole } from "./sectionRole.js";
import { sectionCards } from "./sectionCards.js";
import { sectionSettings } from "./sectionSettings.js";
import { sectionAi } from "./sectionAi.js";
import { sectionActions } from "./sectionActions.js";
import { qrDialog } from "./qrDialog.js";
import { bindCreator } from "./bindCreator.js";

/**
 * The creator: prepare a workshop in five steps. On the left the
 * list of steps (with a short summary each), the save note and
 * "Try it now"; on the right only the open step – no long scrolling.
 * Everything is saved automatically, only on this device.
 *
 * @returns {{title: string, html: string, bind: Function}}
 */
export function viewCreator() {
  const config = loadConfig() || makeEmptyConfig();
  const saved = sessionGet("creator.step");
  const open = CREATOR_STEPS.includes(saved) ? saved : "start";
  const inner = {
    start: sectionMethod(config),
    role: sectionRole(config),
    cards: sectionCards(config),
    ai: sectionAi(config) + sectionSettings(config),
    share: sectionActions(),
  };
  const html = `
    <h1 id="page-title" tabindex="-1">${t("creator.heading")}</h1>
    <p class="lead">${t("creator.lead")}</p>
    <div class="creator-layout" id="creator-layout">
      <aside class="creator-side">
        <nav class="creator-nav" aria-label="${t("creator.navLabel")}">
          ${creatorNav(config, open)}</nav>
        <p id="page-status" class="status creator-saved"
          role="status"></p>
        <a class="button button--try" href="#/try">${t("creator.try")}</a>
      </aside>
      <form id="creator" class="creator" novalidate>
        ${CREATOR_STEPS.map((id) => stepPanel(id, inner[id], open))
          .join("")}
      </form>
    </div>
    ${qrDialog()}`;
  return { title: t("creator.heading"), html, bind: bindCreator };
}
