/** Addresses that only mean "this computer". */
const HERE = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/;

/**
 * Will the browser block this AI address from this page?
 *
 * A page from https (e.g. GitHub Pages) may not talk to a plain
 * http address in the network ("mixed content"). Browsers make an
 * exception for this computer itself (localhost).
 *
 * @param {string} url - address of the AI
 * @returns {boolean} true if blocked
 */
export function blockedByPage(url) {
  return window.location.protocol === "https:" &&
    /^http:\/\//.test(url || "") && !HERE.test(url);
}
