import { wanderStep } from "./wanderStep.js";
import { freezeWalkers } from "./freezeWalkers.js";

/** Started once; the cats are found again on every tick. */
let started = false;

/**
 * Let the day cats on the meadow wander around at random.
 *
 * One clock for all cats: each cat waits a random time, then makes a
 * move (wanderStep). Nothing moves while animations are paused, the
 * page is hidden, it is night, or the cat is busy with a trick.
 */
export function startWandering() {
  if (started) return;
  started = true;
  const root = document.documentElement;
  new MutationObserver(() => {
    if (root.classList.contains("motion-paused")) freezeWalkers();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  window.setInterval(() => {
    if (root.classList.contains("motion-paused") || document.hidden) return;
    if (root.dataset.theme === "dark") return;
    const now = Date.now();
    for (const walker of document.querySelectorAll(".walker")) {
      if (now < Number(walker.dataset.next || 0)) continue;
      if (walker.querySelector(".is-busy")) continue;
      const ms = wanderStep(walker);
      walker.dataset.next = String(now + ms + 3000 + Math.random() * 6000);
    }
  }, 400);
}
