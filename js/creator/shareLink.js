import { encodeConfig } from "../config/encodeConfig.js";
import { matchPreset } from "../config/matchPreset.js";
import { lanAddress } from "../util/lanAddress.js";

/**
 * Make a link that loads this setup on another device.
 *
 * An unchanged ready-made setup only needs its name (a short link and
 * a small QR code). Any other setup is packed into the link itself;
 * it sits after "#", so it is never sent to a server.
 * When napchat runs on this laptop (localhost), the link uses the
 * laptop's Wi-Fi address instead, so tablets can open it.
 *
 * @param {object} config - validated config
 * @returns {Promise<string>} full link
 */
export async function shareLink(config) {
  const lan = await lanAddress();
  const { pathname, search } = window.location;
  const base = lan ? `${lan}${pathname}${search}`
    : window.location.href.split("#")[0];
  const preset = await matchPreset(config);
  if (preset) return `${base}#/preset/${preset}`;
  return `${base}#/load/${await encodeConfig(config)}`;
}
