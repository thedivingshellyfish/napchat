import { t } from "../i18n/t.js";

/**
 * Step "Share": three ways to bring the setup onto the workshop
 * devices – file, link, QR code (shown big or printed as a poster) –
 * plus deleting everything on this device.
 *
 * @returns {string} HTML (inside the step panel)
 */
export function sectionActions() {
  const way = (icon, id, body) => `<section class="share-way"
      aria-labelledby="share-${id}">
      <h3 id="share-${id}"><span aria-hidden="true">${icon}</span>
        ${t(`creator.share.${id}`)}</h3>
      <p>${t(`creator.share.${id}Text`)}</p>${body}</section>`;
  return `<div class="share-grid">
    ${way("📄", "file", `<button type="button" class="button"
      data-action="export">${t("creator.export")}</button>`)}
    ${way("🔗", "link", `<button type="button" class="button"
      data-action="copy-link">${t("creator.copyLink")}</button>
      <p class="field-hint">${t("creator.linkHint")}</p>`)}
    ${way("📱", "qr", `<div class="share-qr__code" data-qr></div>
      <p class="field-hint" data-qr-note></p>
      <button type="button" class="button" data-action="qr-big">
        ${t("creator.qrBig")}</button>`)}
    </div>
    <details class="danger-zone">
      <summary>${t("creator.dangerTitle")}</summary>
      <p>${t("creator.dangerText")}</p>
      <button type="button" class="button button--danger"
        data-action="delete-all">${t("creator.deleteAll")}</button>
    </details>`;
}
