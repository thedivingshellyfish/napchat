import { clampNumber } from "../util/clampNumber.js";

/** How far the eyes may move, in drawing units (viewBox 200). */
const REACH = 5;

/**
 * Let a live cat look at a point on the screen, e.g. the mouse
 * pointer or the text box. Writes --look-x / --look-y on the box;
 * the CSS moves face and eyes (scss/_live.scss).
 *
 * @param {HTMLElement} box - the .live-cat box
 * @param {number} x - point on the screen (clientX)
 * @param {number} y - point on the screen (clientY)
 */
export function lookAt(box, x, y) {
  const rect = box.getBoundingClientRect();
  const dx = x - (rect.left + rect.width / 2);
  const dy = y - (rect.top + rect.height * 0.45);
  // Far away points give the full turn, near points a small one.
  const far = Math.max(Math.hypot(dx, dy), 1);
  const pull = Math.min(far / 180, 1);
  const lx = clampNumber((dx / far) * REACH * pull, -REACH, REACH, 0);
  const ly = clampNumber((dy / far) * REACH * pull, -REACH, REACH, 0);
  box.style.setProperty("--look-x", lx.toFixed(2));
  box.style.setProperty("--look-y", ly.toFixed(2));
}
