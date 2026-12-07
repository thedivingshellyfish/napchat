import { t } from "../i18n/t.js";
import { qrSvg } from "../util/qrSvg.js";
import { loadConfig } from "../config/loadConfig.js";
import { shareLink } from "./shareLink.js";
import { lanAddress } from "../util/lanAddress.js";

/** More squares per side than this are hard to scan when small. */
const FINE = 57;

/**
 * Keep the QR code of the setup up to date and make "Show big /
 * print" work. Under the small code a note says how to scan it: a
 * setup with a lot of text gives a very fine code, which phones only
 * read when it is shown big. When napchat runs on this laptop, the
 * note also names the Wi-Fi address the code leads to.
 *
 * @param {HTMLElement} root - the creator layout (redrawn with the
 *   page, so no old listeners stay behind)
 * @returns {Function} update – call after every save
 */
export function bindQr(root) {
  const slot = root.querySelector("[data-qr]");
  const note = root.querySelector("[data-qr-note]");
  const dialog = document.getElementById("qr-dialog");
  const big = dialog.querySelector("[data-qr-big]");
  let svg = "";
  const update = async () => {
    const config = loadConfig();
    svg = config ? qrSvg(await shareLink(config)) : "";
    if (!slot.isConnected) return;
    slot.innerHTML = svg;
    // The SVG viewBox is the number of squares plus 8 for the margin.
    const size = Number(svg.match(/viewBox="0 0 (\d+)/)?.[1] || 0) - 8;
    const lan = await lanAddress();
    note.textContent = !svg ? t("creator.qrTooLong")
      : size > FINE ? t("creator.qrFine", { n: String(size) })
      : t("creator.qrOk");
    if (svg && lan) {
      note.textContent += ` ${t("creator.qrLan", { address: lan })}`;
    }
    root.querySelector('[data-action="qr-big"]').hidden = !svg;
  };
  root.addEventListener("click", (event) => {
    if (event.target.closest('[data-action="qr-big"]') && svg) {
      big.innerHTML = svg;
      dialog.querySelector("[data-qr-title]").textContent =
        loadConfig()?.title || t("creator.heading");
      dialog.showModal();
    }
  });
  dialog.querySelector("[data-qr-print]").addEventListener("click",
    () => window.print());
  return update;
}
