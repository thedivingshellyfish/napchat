import { t } from "../i18n/t.js";
import { loadConfig } from "../config/loadConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { loadPreset } from "../config/loadPreset.js";
import { clearAllData } from "../config/clearAllData.js";
import { makeEmptyConfig } from "../config/makeEmptyConfig.js";
import { copyText } from "../util/copyText.js";
import { readCreatorForm } from "./readCreatorForm.js";
import { showStatus } from "./showStatus.js";
import { applyAiPreset } from "./applyAiPreset.js";
import { exportConfig } from "./exportConfig.js";
import { importConfig } from "./importConfig.js";
import { shareLink } from "./shareLink.js";
import { qrSvg } from "../util/qrSvg.js";
import { renderRoute } from "../router/renderRoute.js";
import { bindCards } from "./bindCards.js";
import { creatorState } from "./creatorState.js";

/**
 * Make the creator work: save on every change, and the buttons for
 * templates, export, import, link and deleting.
 */
export function bindCreator() {
  const form = document.getElementById("creator");
  if (!form) return;
  const current = () => loadConfig() || makeEmptyConfig();
  const updateQr = async () => {
    const box = form.querySelector(".share-qr");
    const slot = form.querySelector("[data-qr]");
    if (!box || !slot) return;
    const svg = qrSvg(await shareLink(current()));
    if (!form.isConnected) return;
    slot.innerHTML = svg;
    box.hidden = !svg;
  };
  const save = () => {
    // A redrawn creator has a new form: never save the old one.
    if (!form.isConnected) return;
    const ok = saveConfig(readCreatorForm(form, current()));
    showStatus(t(ok ? "creator.saved" : "creator.saveFull"));
    updateQr();
  };
  let timer = 0;
  form.addEventListener("input", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(save, 400);
  });
  form.addEventListener("change", (event) => {
    if (event.target.name === "c-ai-preset") applyAiPreset(form);
    if (event.target.dataset.action === "import") return;
    save();
  });
  form.addEventListener("click", (event) => onAction(event, form, save));
  bindCards(form, () => renderRoute({ force: true, focus: false }));
  form.querySelector('[data-action="import"]')
    .addEventListener("change", (event) => onImport(event.target));
  updateQr();
}

/**
 * Handle the action buttons of the creator.
 *
 * @param {Event} event - click event
 * @param {HTMLFormElement} form - the creator form
 * @param {Function} save - saves the form
 */
async function onAction(event, form, save) {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "load-preset") {
    if (!window.confirm(t("creator.confirmPreset"))) return;
    const id = form["c-method"].value;
    saveConfig(id === "custom" ? makeEmptyConfig() :
      (await loadPreset(id)) || makeEmptyConfig());
    creatorState.card = 0;
    await renderRoute({ force: true, focus: false });
    showStatus(t("creator.presetLoaded"));
  } else if (action === "export") {
    save();
    exportConfig(loadConfig());
    showStatus(t("creator.exported"));
  } else if (action === "copy-link") {
    save();
    const ok = await copyText(await shareLink(loadConfig()));
    showStatus(t(ok ? "creator.linkCopied" : "creator.linkFailed"));
  } else if (action === "delete-all") {
    if (!window.confirm(t("creator.confirmDelete"))) return;
    clearAllData();
    await renderRoute({ force: true, focus: false });
    showStatus(t("creator.deleted"));
  }
}

/**
 * Load a setup file the person picked.
 *
 * @param {HTMLInputElement} input - the file input
 */
async function onImport(input) {
  const config = await importConfig(input.files[0]);
  input.value = "";
  if (!config) {
    showStatus(t("creator.importFailed"));
    return;
  }
  saveConfig(config);
  await renderRoute({ force: true, focus: false });
  showStatus(t("creator.imported"));
}
