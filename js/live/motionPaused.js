/**
 * Are animations switched off? (pause button, or the system asks for
 * less motion – see js/theme/initMotion.js)
 *
 * @returns {boolean} true when nothing should move on its own
 */
export function motionPaused() {
  return document.documentElement.classList.contains("motion-paused");
}
