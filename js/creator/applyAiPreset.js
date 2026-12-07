import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { needsLocalStart } from "./needsLocalStart.js";

/**
 * When another AI connection is picked: fill in its address and model,
 * show its note, hide the fields for copy & paste and the key field
 * for AIs without a key. For local AIs on an https page, show the
 * hint to start napchat on the laptop.
 *
 * @param {HTMLFormElement} form - the creator form
 */
export function applyAiPreset(form) {
  const preset = AI_PRESETS.find((p) => p.id === form["c-ai-preset"].value);
  if (!preset) return;
  form["c-ai-url"].value = preset.baseUrl;
  form["c-ai-model"].value = preset.model;
  form.querySelector(".ai-fields").hidden = preset.mode === "copy";
  for (const field of form.querySelectorAll(".ai-key")) {
    field.hidden = preset.mode !== "api";
  }
  document.getElementById("c-ai-note").textContent =
    t("ai.preset." + preset.id);
  document.getElementById("c-ai-local").hidden = !needsLocalStart(preset);
}
