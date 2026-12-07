import { t } from "../i18n/t.js";
import { sendChat } from "../chat/sendChat.js";
import { listModels } from "../chat/listModels.js";
import { proxyLacksRoom } from "./proxyLacksRoom.js";
import { blockedByPage } from "./blockedByPage.js";

/** AIs with their own advice when they cannot be reached. */
const OWN_ADVICE = ["ollama", "lmstudio", "proxy"];

/**
 * Try the AI connection before the workshop: check the address, ask
 * for the list of models, then send one tiny chat ("Hi").
 * The result is a sentence in plain words: what works, or what to
 * do. Without a model name, the first model of the server is tried
 * (and returned, so the creator can fill it in). Nothing is saved.
 *
 * @param {object} o
 * @param {object} o.preset - entry of AI_PRESETS
 * @param {string} o.baseUrl - address of the AI
 * @param {string} o.model - model name
 * @param {string} o.key - API key ("" for local models)
 * @returns {Promise<{ok: boolean, text: string, models: string[],
 *   model: string}>} result; model: the model that was tried
 */
export async function testConnection({ preset, baseUrl, key, ...o }) {
  let model = o.model;
  const fail = (text, models = []) => ({ ok: false, text, models, model });
  if (!baseUrl) return fail(t("test.noaddress"));
  if (proxyLacksRoom(preset.id, baseUrl)) return fail(t("test.room"));
  if (blockedByPage(baseUrl)) return fail(t("test.mixed"));
  const models = await listModels(baseUrl, key);
  const list = models.slice(0, 8).join(", ");
  model ||= models[0] || "";
  if (!model) return fail(t("test.noModel"));
  const known = models.some((id) => id === model ||
    id === `${model}:latest`);
  if (models.length && !known) return fail(modelText(), models);
  try {
    const answer = await sendChat({ baseUrl, model, key,
      system: "Answer with one short, friendly word.",
      messages: [{ role: "user", text: "Hi" }] });
    const short = answer.length > 80 ? `${answer.slice(0, 80)}…`
      : answer;
    return { ok: true, text: t("test.ok", { answer: short }), models,
      model };
  } catch (error) {
    return fail(errorText(error.message), models);
  }

  /** "This model is missing", with a tip for Ollama. */
  function modelText() {
    const tip = preset.id === "ollama"
      ? ` ${t("test.pullTip", { model })}` : "";
    return t("test.model", { model, list: list || "–" }) + tip;
  }

  /** Plain words for an error code of sendChat. */
  function errorText(code) {
    if (code === "network") {
      const who = OWN_ADVICE.includes(preset.id) ? preset.id : "api";
      return t(`test.network.${who}`);
    }
    if (code === "auth") {
      return t(preset.id === "proxy" ? "test.authProxy" : "test.auth");
    }
    if (code === "model") return modelText();
    return t(`chat.error.${code}`);
  }
}
