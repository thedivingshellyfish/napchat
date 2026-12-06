import { state } from "../app/state.js";
import { fetchText } from "../util/fetchText.js";
import { parsePreset } from "./parsePreset.js";
import { validateConfig } from "./validateConfig.js";

/**
 * Load a ready-made setup for one method, in the current language.
 *
 * @param {string} id - method id, e.g. "build-your-bot"
 * @returns {Promise<object|null>} validated config, or null
 */
export async function loadPreset(id) {
  const text = await fetchText(`content/${state.lang}/presets/${id}.md`) ??
    await fetchText(`content/en/presets/${id}.md`);
  if (!text) return null;
  return validateConfig(parsePreset(text));
}
