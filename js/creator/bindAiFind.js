import { t } from "../i18n/t.js";
import { findOllama } from "./findOllama.js";

/**
 * "Ollama found – use it?" (creator, step 4).
 *
 * Looks for Ollama on the laptop (see findOllama) and, if it runs,
 * offers to fill in AI, address and model with one click:
 * - reachable in the Wi-Fi: ready for the tablets, too,
 * - only on this laptop: works here, with a link how to open it for
 *   the Wi-Fi,
 * - no model yet: says how to load one.
 * Nothing shows if Ollama is not found or is already set like this.
 *
 * @param {HTMLFormElement} form - the creator form
 */
export async function bindAiFind(form) {
  const box = form.querySelector("#c-ai-found");
  if (!box) return;
  const found = await findOllama();
  if (!found || !form.isConnected) return;
  const preset = form["c-ai-preset"];
  const url = form["c-ai-url"];
  const model = form["c-ai-model"];
  // The model field suggests what Ollama has.
  form.querySelector("#c-ai-models").replaceChildren(
    ...found.models.map((id) => new Option(id)));
  const now = model.value.trim();
  const pick = found.models.find((id) => id === now ||
    id === `${now}:latest`) || found.models.find((id) =>
    id.startsWith("llama3.2")) || found.models[0] || "";
  const same = preset.value === "ollama" &&
    url.value.trim().replace(/\/+$/, "") === found.url;
  if (same && found.models.length) return;
  const list = found.models.slice(0, 5).join(", ");
  const text = box.querySelector("#c-ai-found-text");
  const use = box.querySelector("#c-ai-found-use");
  if (!found.models.length) {
    text.textContent = t("find.noModel");
    use.hidden = true;
  } else {
    text.textContent = t(found.wifi ? "find.wifi" : "find.here",
      { models: list });
  }
  box.querySelector("#c-ai-found-link").hidden = found.wifi;
  box.hidden = false;
  use.addEventListener("click", () => {
    // Like picking it by hand: fills the defaults, saves (bindCreator).
    preset.value = "ollama";
    preset.dispatchEvent(new Event("change", { bubbles: true }));
    url.value = found.url;
    model.value = pick;
    model.dispatchEvent(new Event("input", { bubbles: true }));
    // Said in the box (it is read out): "Saved" takes the status line.
    use.hidden = true;
    text.textContent = t("find.done", { url: found.url, model: pick });
    // The button is gone: the focus goes on to the model field.
    model.focus();
  });
}
