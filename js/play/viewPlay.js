import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { loadConfig } from "../config/loadConfig.js";
import { playCard } from "./playCard.js";
import { lookPanel } from "./lookPanel.js";
import { bindLook } from "./bindLook.js";
import { noConfig } from "./noConfig.js";
import { stageStyle } from "./stageStyle.js";
import { endWorkshopBox } from "../app/endWorkshopBox.js";

/**
 * The play screen: the character cards that groups tap.
 * With `edit` ("Try it now") the look panel is shown as well.
 *
 * @param {boolean} edit - show the look panel
 * @returns {{title: string, html: string, bind?: Function}}
 */
export function viewPlay(edit) {
  const config = loadConfig();
  if (!config) return noConfig();
  const title = escapeHtml(config.title || t("play.title"));
  const role = config.role.name
    ? `<p class="play-role">${t("play.youAre",
      { name: escapeHtml(config.role.name) })}</p>` : "";
  const html = `
    ${edit ? lookPanel(config) : ""}
    <div ${stageStyle(config.look)}>
      <div class="stage-head">
        <h1 id="page-title" tabindex="-1">${title}</h1>
        ${role}
        <p>${t("play.pick")}</p>
      </div>
      <ul class="play-cards">${config.cards.map(playCard).join("")}</ul>
    </div>
    ${endWorkshopBox()}`;
  return { title, html, bind: edit ? bindLook : undefined };
}

