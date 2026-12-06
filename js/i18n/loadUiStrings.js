import { fetchText } from "../util/fetchText.js";
import { parseUiStrings } from "./parseUiStrings.js";

/** Texts already asked for, per language (each file is fetched once). */
const CACHE = new Map();

/**
 * Load the UI texts of one language.
 * Asking twice gives the same answer without a second download.
 *
 * @param {string} lang - language code
 * @returns {Promise<Object<string, string>>} texts, empty if missing
 */
export function loadUiStrings(lang) {
  if (!CACHE.has(lang)) {
    CACHE.set(lang, fetchText(`content/${lang}/ui.md`)
      .then((markdown) => (markdown ? parseUiStrings(markdown) : {})));
  }
  return CACHE.get(lang);
}
