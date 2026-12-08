import { sessionGet } from "../util/sessionGet.js";
import { originOf } from "../util/originOf.js";

/**
 * The API key typed in on this device – kept only for this tab and
 * never part of a setup, an export or a link.
 *
 * The key belongs to the AI address it was typed in for (see
 * setApiKey). For any other address there is no key: a setup from a
 * link or a file with another address can never send the key away.
 *
 * @param {string} baseUrl - the AI address the chat goes to
 * @returns {string} key, or ""
 */
export function getApiKey(baseUrl) {
  const key = sessionGet("apikey") || "";
  const origin = originOf(baseUrl);
  return key && origin && sessionGet("apikeyFor") === origin ? key : "";
}
