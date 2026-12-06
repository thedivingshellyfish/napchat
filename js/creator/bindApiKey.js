import { t } from "../i18n/t.js";
import { sessionSet } from "../util/sessionSet.js";
import { showStatus } from "./showStatus.js";

/**
 * Make the API key field work: keep the key for this browser tab
 * (all chats use it), and show or hide what was typed.
 *
 * @param {HTMLFormElement} form - the creator form
 */
export function bindApiKey(form) {
  const input = form.querySelector("#c-ai-key");
  const show = form.querySelector("#c-ai-key-show");
  if (!input) return;
  input.addEventListener("change", () => {
    const key = input.value.trim();
    sessionSet("apikey", key || null);
    showStatus(t(key ? "creator.aiKeyStored" : "creator.aiKeyCleared"));
  });
  show.addEventListener("change", () => {
    input.type = show.checked ? "text" : "password";
  });
}
