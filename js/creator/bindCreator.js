import { t } from "../i18n/t.js";
import { loadConfig } from "../config/loadConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { clearAllData } from "../config/clearAllData.js";
import { makeEmptyConfig } from "../config/makeEmptyConfig.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { copyText } from "../util/copyText.js";
import { readCreatorForm } from "./readCreatorForm.js";
import { showStatus } from "./showStatus.js";
import { applyAiPreset } from "./applyAiPreset.js";
import { bindAiTest } from "./bindAiTest.js";
import { bindAiFind } from "./bindAiFind.js";
import { exportConfig } from "./exportConfig.js";
import { importConfig } from "./importConfig.js";
import { shareLink } from "./shareLink.js";
import { bindQr } from "./bindQr.js";
import { bindSteps } from "./bindSteps.js";
import { bindApiKey } from "./bindApiKey.js";
import { creatorNav } from "./creatorNav.js";
import { showTemperature } from "./showTemperature.js";
import { renderRoute } from "../router/renderRoute.js";
import { bindCards } from "./bindCards.js";

/**
 * Make the creator work: save on every change, and the buttons for
 * templates, export, import, link and deleting.
 */
export function bindCreator() {
  const form = document.getElementById("creator");
  if (!form) return;
  const root = document.getElementById("creator-layout");
  const current = () => loadConfig() || makeEmptyConfig();
  const updateQr = bindQr(root);
  const nav = root.querySelector(".creator-nav");
  const save = () => {
    // A redrawn creator has a new form: never save the old one.
    if (!form.isConnected) return;
    const config = readCreatorForm(form, current());
    const ok = saveConfig(config);
    showStatus(t(ok ? "creator.saved" : "creator.saveFull"));
    // The step list shows the new summaries (title, cards, AI).
    const open = nav.querySelector("[aria-current]")?.dataset.stepGo;
    nav.innerHTML = creatorNav(config, open);
    updateQr();
  };
  let timer = 0;
  form.addEventListener("input", (event) => {
    // The API key is not part of the setup (see bindApiKey).
    if (event.target.id.startsWith("c-ai-key")) return;
    if (event.target.id === "c-ai-temp") showTemperature(event.target);
    window.clearTimeout(timer);
    timer = window.setTimeout(save, 400);
  });
  form.addEventListener("change", (event) => {
    if (event.target.name === "c-ai-preset") applyAiPreset(form);
    if (event.target.name === "c-timer") {
      form.querySelector(".timer-minutes").hidden = !event.target.checked;
    }
    if (event.target.dataset.action === "import") return;
    if (event.target.id.startsWith("c-ai-key")) return;
    save();
  });
  form.addEventListener("click", (event) => onAction(event, form, save));
  bindAiTest(form);
  bindAiFind(form);
  bindCards(form, () => renderRoute({ force: true, focus: false }));
  bindSteps(root);
  bindApiKey(form);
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
  if (action === "export") {
    save();
    exportConfig(loadConfig());
    showStatus(t("creator.exported"));
  } else if (action === "copy-link") {
    save();
    const ok = await copyText(await shareLink(loadConfig()));
    showStatus(t(ok ? "creator.linkCopied" : "creator.linkFailed"));
  } else if (action === "new") {
    if (!window.confirm(t("creator.confirmNew"))) return;
    saveConfig(makeEmptyConfig());
    await renderRoute({ force: true, focus: false });
    showStatus(t("creator.newDone"));
  } else if (action === "delete-all") {
    if (!window.confirm(t("creator.confirmDelete"))) return;
    clearAllData();
    await renderRoute({ force: true, focus: false });
    showStatus(t("creator.deleted"));
  }
}

/**
 * Load a setup file the person picked. A saved, different setup is
 * only replaced after a yes: the question names the file's setup and
 * its AI (WCAG 3.3.4), like a setup link does (see viewLoad).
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
  const saved = loadConfig();
  const same = JSON.stringify(saved) === JSON.stringify(config);
  if (saved && !same && !window.confirm(importQuestion(config))) {
    showStatus(t("creator.importKept"));
    return;
  }
  saveConfig(config);
  await renderRoute({ force: true, focus: false });
  showStatus(t("creator.imported"));
}

/**
 * The question before a setup file replaces the saved setup.
 *
 * @param {object} config - the setup from the file (validated)
 * @returns {string} plain text for window.confirm
 */
function importQuestion(config) {
  const preset = AI_PRESETS.find((p) => p.id === config.ai.preset);
  const ai = preset.mode === "copy" ? preset.name
    : `${preset.name} – ${config.ai.baseUrl}`;
  return t("creator.confirmImport", {
    name: config.title || t("load.askTitle"), ai });
}
