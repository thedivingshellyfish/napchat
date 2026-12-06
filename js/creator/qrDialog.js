import { t } from "../i18n/t.js";

/**
 * The big QR code: a window that fills the screen (for a projector
 * or a tablet held up in the room) and can be printed as a poster.
 * The code itself is filled in by bindQr.js.
 *
 * @returns {string} HTML
 */
export function qrDialog() {
  return `<dialog class="qr-dialog" id="qr-dialog"
    aria-labelledby="qr-title">
    <h2 id="qr-title" data-qr-title></h2>
    <div class="qr-big" data-qr-big></div>
    <ol class="qr-steps">
      <li>${t("creator.qrStep1")}</li>
      <li>${t("creator.qrStep2")}</li>
      <li>${t("creator.qrStep3")}</li>
    </ol>
    <form method="dialog" class="button-row qr-actions">
      <button type="button" class="button" data-qr-print>
        ${t("creator.qrPrint")}</button>
      <button class="button button--ghost">${t("creator.qrClose")}
      </button>
    </form>
  </dialog>`;
}
