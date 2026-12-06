import { announce } from "../util/announce.js";

/**
 * Show a short message in the status line of the page (creator,
 * chat, play screen) and tell screen readers.
 *
 * @param {string} text - message, e.g. "Saved on this device."
 */
export function showStatus(text) {
  const box = document.getElementById("page-status");
  if (box) box.textContent = text;
  announce(text);
}
