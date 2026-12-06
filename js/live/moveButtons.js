import { t } from "../i18n/t.js";

/** Moves that get a button (see liveActs.js), in this order. */
const MOVES = ["jump", "wave", "step", "groom", "yawn", "wag"];

/**
 * Buttons to try out the cat's moves in the avatar builder.
 * "Lie down" is a switch (aria-pressed); "Sleep" lies down and
 * closes the eyes. Real buttons, so keyboard and screen readers can
 * use them (WCAG 2.1.1, 4.1.2). js/avatar/bindStudio.js makes them
 * work.
 *
 * @returns {string} HTML
 */
export function moveButtons() {
  const buttons = MOVES.map((id) => `<button type="button"
    class="chip-button" data-move="${id}">${t(`live.move.${id}`)}
    </button>`).join("");
  return `<div class="move-buttons" role="group"
    aria-labelledby="move-title">
    <h3 id="move-title">${t("live.movesTitle")}</h3>
    <p class="field-hint">${t("live.movesHint")}</p>
    <div class="move-row">${buttons}
      <button type="button" class="chip-button" data-move="lie"
        aria-pressed="false">${t("live.move.lie")}</button>
      <button type="button" class="chip-button" data-move="sleep">
        ${t("live.move.sleep")}</button>
    </div></div>`;
}
