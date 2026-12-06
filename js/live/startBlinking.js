import { motionPaused } from "./motionPaused.js";
import { flashClass } from "./flashClass.js";

/**
 * Let a live cat blink now and then (every 2.5–6 seconds),
 * sometimes twice. Stops by itself when the box leaves the page.
 * No blinking while animations are paused.
 *
 * @param {HTMLElement} box - the .live-cat box
 */
export function startBlinking(box) {
  const next = () => {
    if (!box.isConnected) return;
    const asleep = box.classList.contains("is-sleeping");
    if (!motionPaused() && !asleep) {
      flashClass(box, "is-blinking", 140);
      if (Math.random() < 0.25) {
        window.setTimeout(() => flashClass(box, "is-blinking", 140), 300);
      }
    }
    window.setTimeout(next, 2500 + Math.random() * 3500);
  };
  window.setTimeout(next, 1500);
}
