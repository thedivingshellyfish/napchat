import { t } from "../i18n/t.js";

/**
 * Step 6: save, share and try – export, import, link, test, delete.
 *
 * @returns {string} HTML
 */
export function sectionActions() {
  return `<section class="panel" aria-labelledby="c-step6">
    <h2 id="c-step6"><span class="step-nr" aria-hidden="true">6</span>
      ${t("creator.step6")}</h2>
    <p>${t("creator.step6Text")}</p>
    <div class="button-row">
      <button type="button" class="button" data-action="export">
        ${t("creator.export")}</button>
      <label class="button button--ghost file-button">
        ${t("creator.import")}
        <input type="file" accept="application/json,.json"
          data-action="import" class="visually-hidden-input"></label>
      <button type="button" class="button button--ghost"
        data-action="copy-link">${t("creator.copyLink")}</button>
      <a class="button button--try" href="#/try">${t("creator.try")}</a>
    </div>
    <p class="field-hint">${t("creator.linkHint")}</p>
    <div class="share-qr" hidden>
      <div class="share-qr__code" data-qr aria-hidden="true"></div>
      <p class="field-hint">${t("creator.qrHint")}</p>
    </div>
    <hr>
    <button type="button" class="button button--danger"
      data-action="delete-all">${t("creator.deleteAll")}</button>
  </section>`;
}
