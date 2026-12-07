import { catAction } from "./catAction.js";

/** Started once; the cats are found again on every touch check. */
let started = false;

/** How softly the jellyfish swims after its goal (0–1 per frame). */
const EASE = 0.035;

/** A cat plays at most this often with the jellyfish (ms). */
const PAUSE = 3000;

/**
 * The jellyqda jellyfish swims over the footer meadow.
 *
 * - On its own it drifts to a new spot now and then.
 * - While the pointer is in the footer, it swims after it (on touch
 *   screens: where you tap or drag on the meadow).
 * - When it touches a cat, the cat does a little trick (catAction,
 *   without a screen reader message: the jellyfish is decoration).
 * Nothing moves while animations are paused or the page is hidden.
 */
export function startJelly() {
  const jelly = document.getElementById("meadow-jelly");
  const meadow = jelly?.parentElement;
  const footer = jelly?.closest(".site-footer");
  if (started || !jelly || !footer) return;
  started = true;
  const root = document.documentElement;
  let x = meadow.clientWidth * 0.7;
  let y = meadow.clientHeight * 0.3;
  let goal = { x, y };
  let follow = false;
  let nextDrift = 0;
  const played = new WeakMap();
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const aim = (event) => {
    const box = meadow.getBoundingClientRect();
    const half = jelly.offsetWidth / 2;
    goal = {
      x: clamp(event.clientX - box.left, half, box.width - half),
      y: clamp(event.clientY - box.top, half, box.height - half),
    };
    follow = true;
  };
  footer.addEventListener("pointermove", aim);
  footer.addEventListener("pointerdown", aim);
  footer.addEventListener("pointerleave", () => { follow = false; });
  const touch = (now) => {
    const me = jelly.getBoundingClientRect();
    for (const cat of meadow.querySelectorAll(".cat-btn")) {
      if (!cat.offsetParent) continue; // the other (day/night) set
      const box = cat.getBoundingClientRect();
      const hit = me.left < box.right && me.right > box.left &&
        me.top < box.bottom && me.bottom > box.top;
      if (!hit || now < (played.get(cat) || 0)) continue;
      played.set(cat, now + PAUSE);
      catAction(cat, true);
      jelly.classList.remove("is-booping");
      void jelly.offsetWidth; // restart the little squish
      jelly.classList.add("is-booping");
    }
  };
  const frame = (now) => {
    window.requestAnimationFrame(frame);
    if (root.classList.contains("motion-paused")) return;
    if (!follow && now > nextDrift) {
      const w = meadow.clientWidth;
      const h = meadow.clientHeight;
      goal = { x: w * (0.08 + Math.random() * 0.84),
        y: h * (0.2 + Math.random() * 0.65) };
      nextDrift = now + 5000 + Math.random() * 5000;
    }
    const dx = goal.x - x;
    x += dx * EASE;
    y += (goal.y - y) * EASE;
    const tilt = clamp(dx * 0.08, -12, 12);
    jelly.style.transform = `translate(${x.toFixed(1)}px, ` +
      `${y.toFixed(1)}px) translate(-50%, -50%) rotate(${tilt}deg)`;
    touch(now);
  };
  window.requestAnimationFrame(frame);
}
