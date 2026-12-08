import { sessionSet } from "../util/sessionSet.js";
import { originOf } from "../util/originOf.js";

/**
 * Keep the API key for this browser tab, together with the AI address
 * it is meant for (only scheme, host and port count). getApiKey gives
 * it out only for that address.
 *
 * @param {string} key - the key; "" deletes it
 * @param {string} baseUrl - the AI address from the creator
 */
export function setApiKey(key, baseUrl) {
  sessionSet("apikey", key || null);
  sessionSet("apikeyFor", key ? originOf(baseUrl) || null : null);
}
