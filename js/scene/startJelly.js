import { catAction } from "./catAction.js";

/** Started once; the cats are found again on every touch check. */
let started = false;

/**
 * How a jellyfish swims: it squeezes its bell (a pulse), shoots
 * forward a little, then glides, slows down and sinks gently.
 * Speeds in px per second.
 */
const SWIM = {
  push: 70, // speed after a pulse, drifting on its own
  pushFollow: 115, // speed after a pulse, following the pointer
  every: 2200, // ms between pulses, drifting
  everyFollow: 1500, // ms between pulses, following
  drag: 1.3, // how fast it slows down while gliding
  sink: 6, // how fast it sinks between pulses
};

/** A cat plays at most this often with the jellyfish (ms). */
const PAUSE = 3000;

/**
 * The jellyqda jellyfish swims over the footer meadow, in calm
 * pulses like a real jellyfish.
 *
 * - On its own it swims to a new spot now and then.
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
  const svg = jelly.querySelector("svg");
  let x = meadow.clientWidth * 0.7;
  let y = meadow.clientHeight * 0.3;
  let vx = 0;
  let vy = 0;
  let tilt = 0;
  let goal = { x, y };
  let follow = false;
  let nextGoal = 0;
  let nextPulse = 0;
  let last = 0;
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
  const squish = (name) => {
    svg.classList.remove(name);
    void svg.getBoundingClientRect(); // restart the animation
    svg.classList.add(name);
  };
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
      squish("is-booping");
    }
  };
  // One pulse: squeeze the bell and push towards the goal.
  const pulse = () => {
    const dx = goal.x - x;
    const dy = goal.y - y;
    const far = Math.hypot(dx, dy);
    if (far < 12) return;
    const push = (follow ? SWIM.pushFollow : SWIM.push) *
      Math.min(1, far / 80);
    vx += (dx / far) * push;
    vy += (dy / far) * push;
    squish("is-pulsing");
  };
  const frame = (now) => {
    window.requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (root.classList.contains("motion-paused")) return;
    const w = meadow.clientWidth;
    const h = meadow.clientHeight;
    if (!follow && now > nextGoal) {
      goal = { x: w * (0.08 + Math.random() * 0.84),
        y: h * (0.15 + Math.random() * 0.6) };
      nextGoal = now + 9000 + Math.random() * 8000;
    }
    if (now > nextPulse) {
      pulse();
      nextPulse = now + (follow ? SWIM.everyFollow : SWIM.every) +
        Math.random() * 400;
    }
    // Glide: slow down, sink a little.
    const keep = Math.exp(-SWIM.drag * dt);
    vx *= keep;
    vy = vy * keep + SWIM.sink * dt;
    x = clamp(x + vx * dt, 20, w - 20);
    y = clamp(y + vy * dt, 20, h - 20);
    // The bell leans into the direction it swims.
    tilt += (clamp(vx * 0.35, -22, 22) - tilt) * Math.min(1, dt * 3);
    jelly.style.transform = `translate(${x.toFixed(1)}px, ` +
      `${y.toFixed(1)}px) translate(-50%, -50%) rotate(${
      tilt.toFixed(1)}deg)`;
    touch(now);
  };
  window.requestAnimationFrame(frame);
}
