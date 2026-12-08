import { t } from "../i18n/t.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { drawAvatar } from "../avatar/drawAvatar.js";
import { liveCat } from "../live/liveCat.js";
import { getApiKey } from "./getApiKey.js";
import { renderMessage } from "./renderMessage.js";
import { xrayBox } from "./xrayBox.js";
import { helpDialog } from "./helpDialog.js";
import { chatAiLine } from "./chatAiLine.js";
import { moodLabel } from "./moodLabel.js";
import { storageGet } from "../util/storageGet.js";

/**
 * The built-in chat: the avatar (alive, it reacts and can be petted,
 * see js/live/), the messages, the input.
 *
 * @param {object} config - setup
 * @param {object[]} messages - chat so far
 * @param {object} avatar - the group's avatar
 * @param {{user: string, bot: string}} names - who is who
 * @param {string} prompt - the hidden bot instruction (x-ray view)
 * @returns {string} HTML
 */
export function chatPanel(config, messages, avatar, names, prompt) {
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  const last = [...messages].reverse().find((m) => m.mood);
  // The key is typed in once, in the creator (step "AI & settings").
  const key = preset.mode === "api" &&
    !getApiKey(config.ai.baseUrl)
    ? `<p class="note">${t("chat.keyMissing")}
      <a href="#/creator" data-chat="to-key">${t("chat.keyGo")}</a></p>`
    : "";
  const user = escapeHtml(names.user);
  return `<section class="panel chat" aria-labelledby="chat-title">
    <div class="chat-head">
      <div class="chat-avatar">${liveCat(drawAvatar(avatar,
        { id: "chat", mood: last?.mood }), names.bot, "chat-avatar")}
        <p class="mood-text" id="mood-text"
          ${storageGet("moodText") === "off" ? "hidden" : ""}>${
          moodLabel(last?.mood || avatar.mood)}</p>
        <label class="mood-switch"><input type="checkbox"
          id="mood-toggle" ${storageGet("moodText") === "off" ? ""
          : "checked"}> ${t("chat.moodText")}</label>
      </div>
      <div><h2 id="chat-title">${t("chat.title",
        { name: escapeHtml(names.bot) })}</h2>
        <p>${t("chat.youAre", { name: user })}</p>
        <p class="chat-thinking" id="chat-thinking" hidden>
          ${t("chat.thinking", { name: escapeHtml(names.bot) })}</p></div>
      <button type="button" class="button button--help"
        data-chat="help" aria-haspopup="dialog">
        <span aria-hidden="true">✋</span> ${t("help.button")}</button>
    </div>
    ${key}
    <div class="chat-log" id="chat-log" role="log" tabindex="0"
      aria-label="${t("chat.log")}"><ol class="chat-list">${messages
        .map((m) => renderMessage(m, names)).join("")}</ol></div>
    <form id="chat-form" class="chat-form">
      <label for="chat-input">${t("chat.input", { name: user })}</label>
      <textarea id="chat-input" rows="3" maxlength="2000"
        aria-describedby="chat-input-hint"></textarea>
      <p class="field-hint" id="chat-input-hint">${t("chat.inputHint")}</p>
      <div class="chat-send">
        <button type="submit" class="button">${t("chat.send")}</button>
        <button type="button" class="button button--ghost" id="chat-stop"
          aria-keyshortcuts="Escape" hidden><span aria-hidden="true">⏹
          </span> ${t("chat.stop")}</button>
      </div>
    </form>
    ${chatAiLine(config)}
    <p id="page-status" class="status" role="status"></p>
    ${xrayBox(prompt, names.bot)}
    <div class="button-row">
      ${config.settings.evaluation ? `<button type="button"
        class="button" data-step="report">${t("report.open")}</button>`
        : ""}
      <button type="button" class="button button--ghost"
        data-chat="export">${t("chat.export")}</button>
      <button type="button" class="button button--ghost"
        data-chat="avatar">${t("chat.exportAvatar")}</button>
      <button type="button" class="button button--ghost"
        data-step="avatar">${t("chat.editAvatar")}</button>
      <button type="button" class="button button--ghost"
        data-chat="meadow" aria-pressed="false">
        <span aria-hidden="true">🌿</span> ${t("chat.toMeadow")}</button>
      <button type="button" class="button button--danger"
        data-chat="clear">${t("chat.clear")}</button>
    </div>
    ${helpDialog(config.settings.support || "")}
  </section>`;
}
