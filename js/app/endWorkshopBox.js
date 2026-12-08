import { t } from "../i18n/t.js";

/**
 * The box "Workshop over?" with one button that deletes everything
 * napchat saved on this device (see initEndWorkshop). Shown at the
 * end of the evaluation and below the cards on the play screen, so
 * the facilitator finds it when a group is done. Not printed.
 *
 * @returns {string} HTML
 */
export function endWorkshopBox() {
  return `<section class="panel end-workshop no-print"
    aria-labelledby="end-title">
    <h2 id="end-title">${t("end.title")}</h2>
    <p>${t("end.text")}</p>
    <button type="button" class="button button--ghost"
      data-action="end-workshop"><span aria-hidden="true">🧹</span>
      ${t("end.button")}</button>
  </section>`;
}
