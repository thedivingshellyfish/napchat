/**
 * Switch on the offline version (see sw.js).
 *
 * Browsers allow it only on https pages (e.g. GitHub Pages) and on
 * localhost. Elsewhere, napchat simply works online as before.
 */
export function initOffline() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
