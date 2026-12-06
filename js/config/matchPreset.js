import { state } from "../app/state.js";
import { SETUPS } from "../app/setups.js";
import { fetchText } from "../util/fetchText.js";
import { validateConfig } from "./validateConfig.js";

/**
 * Is this setup exactly one of the ready-made setups (in the current
 * language)? Then a share link only needs its name, "#/preset/<id>",
 * and the QR code becomes small and easy to scan.
 *
 * @param {object} config - validated config
 * @returns {Promise<string>} id of the ready-made setup, or ""
 */
export async function matchPreset(config) {
  const mine = JSON.stringify(config);
  for (const id of SETUPS) {
    const text = await fetchText(`content/${state.lang}/setups/${id}.json`);
    if (!text) continue;
    try {
      if (JSON.stringify(validateConfig(JSON.parse(text))) === mine) {
        return id;
      }
    } catch {
      // A broken file is simply no match.
    }
  }
  return "";
}
