import { t } from "../i18n/t.js";
import { drawAvatar } from "./drawAvatar.js";
import { studioForm } from "./studioForm.js";
import { itemPicker } from "./itemPicker.js";
import { itemList } from "./itemList.js";
import { itemControls } from "./itemControls.js";
import { timerBox } from "./timerBox.js";
import { moveButtons } from "../live/moveButtons.js";

/**
 * The avatar builder: the cat on the left, choices on the right.
 * Extras can be dragged with mouse or finger, or moved with keys and
 * buttons. The cat is alive (js/live/): it blinks, watches the
 * pointer, shows each chosen face with a little move and purrs when
 * petted (paw button, or a click on the cat).
 *
 * @param {object} avatar - current avatar
 * @param {object} settings - config.settings (timer)
 * @returns {string} HTML
 */
export function avatarStudio(avatar, settings) {
  const timer = settings.timer ? timerBox(settings.minutes) : "";
  return `<section class="panel studio" aria-labelledby="studio-title">
    <h2 id="studio-title">${t("avatar.title")}</h2>
    <p>${t("avatar.text")}</p>
    ${timer}
    <div class="studio-grid">
      <div class="studio-stage live-cat" id="studio-stage">
        <div class="studio-art">${drawAvatar(avatar, { id: "studio" })}
        </div>
        <button type="button" class="icon-button studio-pet"
          id="studio-pet" aria-label="${t("live.petStudio")}"
          title="${t("live.petStudio")}"><span aria-hidden="true">🐾</span>
        </button></div>
      <div class="studio-tools">
        ${studioForm(avatar)}
        ${moveButtons()}
        <h3>${t("avatar.addTitle")}</h3>
        <p class="field-hint">${t("avatar.addHint")}</p>
        ${itemPicker()}
        <h3>${t("avatar.onCat")}</h3>
        <div id="item-area">${itemList(avatar.items, -1)}
          ${itemControls(false)}</div>
      </div>
    </div>
    <div class="button-row">
      <button type="button" class="button" data-step="chat">
        ${t("avatar.done")}</button>
    </div>
  </section>`;
}
