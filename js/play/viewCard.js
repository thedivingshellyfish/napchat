import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { renderMarkdown } from "../markdown/renderMarkdown.js";
import { loadConfig } from "../config/loadConfig.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { sessionGet } from "../util/sessionGet.js";
import { drawAvatar } from "../avatar/drawAvatar.js";
import { loadAvatar } from "../avatar/loadAvatar.js";
import { avatarStudio } from "../avatar/avatarStudio.js";
import { chatPanel } from "../chat/chatPanel.js";
import { reportPanel } from "../report/reportPanel.js";
import { loadReport } from "../report/loadReport.js";
import { chatNames } from "../chat/chatNames.js";
import { loadChat } from "../chat/loadChat.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";
import { cardColor } from "./cardColor.js";
import { copyPanel } from "./copyPanel.js";
import { bindCardPage } from "./bindCardPage.js";
import { noConfig } from "./noConfig.js";
import { viewNotFound } from "../views/viewNotFound.js";

/**
 * One character card, after a group tapped it. Three steps:
 * 1. design the avatar (with the short card description, maybe a
 *    timer), 2. chat – built in, or copy & paste, 3. evaluation
 *    (only with the built-in chat, if the creator switched it on).
 *
 * @param {string} id - card position, "0" = first card
 * @returns {{title: string, html: string, bind?: Function}}
 */
export function viewCard(id) {
  const config = loadConfig();
  if (!config) return noConfig();
  const i = Number(id);
  const card = config.cards[i];
  if (!card || !/^\d{1,2}$/.test(id)) return viewNotFound();
  const names = chatNames(card, config, i);
  const name = escapeHtml(names.bot);
  const avatar = loadAvatar(i);
  const mode = AI_PRESETS.find((p) => p.id === config.ai.preset).mode;
  const copy = mode === "copy";
  const saved = sessionGet(`step.${i}`);
  const canReport = !copy && config.settings.evaluation;
  const step = saved === "report" && canReport ? "report"
    : saved === "chat" || saved === "report" ? "chat" : "avatar";
  const role = config.role.name ? `<details class="panel role-card">
      <summary><h2>${t("play.roleTitle",
        { name: escapeHtml(config.role.name) })}</h2></summary>
      <div class="prose">${renderMarkdown(config.role.text).html}
      </div></details>` : "";
  const main = step === "avatar" ? avatarStudio(avatar, config.settings)
    : step === "report" ? reportPanel(config, loadChat(i), names,
      loadReport(i), mode === "local", buildSystemPrompt(card, config))
    : copy ? copyPanel(card, config)
    : chatPanel(config, loadChat(i), avatar, names,
      buildSystemPrompt(card, config));
  const html = `
    <p class="crumb"><a href="#/play">← ${t("play.back")}</a></p>
    <section class="panel card-head" style="--card-bg:${cardColor(
      card.color)}">
      <span class="play-card-cat">${drawAvatar(avatar,
        { id: "head" })}</span>
      <div><h1 id="page-title" tabindex="-1">${name}</h1>
      <p>${escapeHtml(card.description)}</p></div>
    </section>
    ${role}
    ${main}`;
  return { title: names.bot, html,
    bind: () => bindCardPage(i, card, config, names) };
}
