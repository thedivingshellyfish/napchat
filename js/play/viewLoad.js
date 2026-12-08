import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { decodeConfig } from "../config/decodeConfig.js";
import { loadConfig } from "../config/loadConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * Load a setup from a shared link ("#/load/<packed setup>"),
 * save it on this device and go on to the play screen.
 *
 * A device without a setup (or with the same one) loads it at once:
 * scanning the QR code is all a group has to do. A setup that is
 * already saved is never replaced without asking: the page shows
 * what the link brings, its AI included, and waits for a click
 * (WCAG 3.3.4).
 *
 * @param {string} packed - packed setup from the address
 * @returns {Promise<{title: string, html: string, bind?: Function}>}
 */
export async function viewLoad(packed) {
  const config = await decodeConfig(packed || "");
  if (!config) {
    const html = `<section class="panel">
      <h1 id="page-title" tabindex="-1">${t("load.failedTitle")}</h1>
      <p>${t("load.failedText")}</p>
      <p><a class="button" href="#/play">${t("load.toPlay")}</a></p>
    </section>`;
    return { title: t("load.failedTitle"), html };
  }
  const saved = loadConfig();
  if (!saved || JSON.stringify(saved) === JSON.stringify(config)) {
    saveConfig(config);
    const html = `<p class="note">${t("load.done")}</p>`;
    // Replace the long link in the address bar with the short one.
    const bind = () => window.location.replace("#/play");
    return { title: t("load.done"), html, bind };
  }
  return askFirst(config);
}

/**
 * The question before a saved setup is replaced.
 *
 * @param {object} config - the setup from the link (validated)
 * @returns {{title: string, html: string, bind: Function}}
 */
function askFirst(config) {
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  const address = preset.mode === "copy" ? ""
    : ` – <code>${escapeHtml(config.ai.baseUrl)}</code>`;
  const cards = config.cards
    .map((c, i) => `<li>${escapeHtml(c.name ||
      t("creator.cardN", { n: String(i + 1) }))}</li>`).join("");
  const title = config.title || t("load.askTitle");
  const html = `<section class="panel">
    <h1 id="page-title" tabindex="-1">${escapeHtml(title)}</h1>
    <p>${t("load.askText")}</p><ul>${cards}</ul>
    <p>${t("load.askAi")} ${escapeHtml(preset.name)}${address}</p>
    <p class="note">${t("preset.replace")}</p>
    <div class="button-row">
      <button type="button" class="button" id="load-replace">
        ${t("preset.load")}</button>
      <a class="button button--ghost" href="#/play" id="load-keep">
        ${t("load.keep")}</a></div></section>`;
  const bind = () => {
    document.getElementById("load-replace").addEventListener("click",
      () => {
        saveConfig(config);
        window.location.replace("#/play");
      });
  };
  return { title, html, bind };
}
