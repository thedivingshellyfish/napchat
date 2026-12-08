import { t } from "../i18n/t.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { getApiKey } from "../chat/getApiKey.js";
import { testConnection } from "./testConnection.js";
import { proxyLacksRoom } from "./proxyLacksRoom.js";

/**
 * Make "Test the connection" work (creator, step 4), and show the
 * room-code warning for the napchat proxy while typing.
 *
 * After a test, the model field suggests the models the server has;
 * an empty model field gets the model that was tried (the first).
 *
 * @param {HTMLFormElement} form - the creator form
 */
export function bindAiTest(form) {
  const button = form.querySelector("[data-ai-test]");
  const result = form.querySelector("#c-ai-test");
  const room = form.querySelector("#c-ai-room");
  const url = form["c-ai-url"];
  const model = form["c-ai-model"];
  if (!button || !url) return;
  const preset = () =>
    AI_PRESETS.find((p) => p.id === form["c-ai-preset"].value);
  const update = () => {
    room.hidden = !proxyLacksRoom(preset()?.id, url.value);
    form.querySelector("#c-ai-testbox").hidden =
      preset()?.mode === "copy";
    result.textContent = "";
    result.className = "ai-test-result";
  };
  form.addEventListener("input", (event) => {
    if (["c-ai-url", "c-ai-model"].includes(event.target.id)) update();
  });
  form.addEventListener("change", (event) => {
    if (event.target.id === "c-ai-preset") update();
  });
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.className = "ai-test-result";
    result.textContent = t("test.running");
    const answer = await testConnection({ preset: preset(),
      baseUrl: url.value.trim(), model: model.value.trim(),
      key: preset()?.mode === "api" ? getApiKey(url.value) : "" });
    button.disabled = false;
    if (!form.isConnected) return;
    const list = form.querySelector("#c-ai-models");
    list.replaceChildren(...answer.models.map((id) => new Option(id)));
    if (answer.model && !model.value.trim()) {
      model.value = answer.model;
      // Save it like typed text (see bindCreator). This clears the
      // old result, so the new one is written after it.
      model.dispatchEvent(new Event("input", { bubbles: true }));
    }
    result.className = `ai-test-result ai-test-result--${
      answer.ok ? "ok" : "fail"}`;
    result.textContent = answer.text;
  });
}
