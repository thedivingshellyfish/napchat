import { t } from "../i18n/t.js";
import { setApiKey } from "../chat/setApiKey.js";
import { showStatus } from "./showStatus.js";

/**
 * Make the API key field work: keep the key for this browser tab
 * (all chats use it), and show or hide what was typed.
 *
 * The key is kept for the AI address in the creator. When that
 * address or the AI changes here, the key moves with it – only here,
 * where the facilitator sees both. A setup from a link or a file
 * never moves it.
 *
 * @param {HTMLFormElement} form - the creator form
 */
export function bindApiKey(form) {
  const input = form.querySelector("#c-ai-key");
  const show = form.querySelector("#c-ai-key-show");
  if (!input) return;
  const url = () => form["c-ai-url"]?.value || "";
  input.addEventListener("change", () => {
    const key = input.value.trim();
    setApiKey(key, url());
    showStatus(t(key ? "creator.aiKeyStored" : "creator.aiKeyCleared"));
  });
  // Registered after the creator's own listener, so the address of a
  // newly picked AI is already filled in.
  const follow = (event) => {
    if (!["c-ai-url", "c-ai-preset"].includes(event.target.id)) return;
    const key = input.value.trim();
    if (key) setApiKey(key, url());
  };
  form.addEventListener("input", follow);
  form.addEventListener("change", follow);
  show.addEventListener("change", () => {
    input.type = show.checked ? "text" : "password";
  });
}
