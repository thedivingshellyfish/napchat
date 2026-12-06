import { randomItem } from "../util/randomItem.js";

/** Little things a cat does on its own while standing. */
const IDLE = ["hop", "stretch", "roll", "look", "wiggle"];

/**
 * One random move of one meadow cat: walk somewhere (sometimes with
 * a sprint) or do a little trick on the spot.
 *
 * Position is `left` in %, moved by a CSS transition; the cat looks
 * where it walks. Returns how long the move takes.
 *
 * @param {HTMLElement} walker - the cat's wrapper (.walker)
 * @returns {number} milliseconds until the move is done
 */
export function wanderStep(walker) {
  if (Math.random() < 0.5) {
    const idle = randomItem(IDLE);
    walker.classList.add(`idle-${idle}`);
    window.setTimeout(() => walker.classList.remove(`idle-${idle}`), 1600);
    return 1600;
  }
  const from = parseFloat(walker.style.left) || 50;
  // Stay on the meadow: the cat is about 80 px wide.
  const width = walker.parentElement.clientWidth || 800;
  const max = Math.max(10, 100 - 8000 / width);
  const to = 2 + Math.random() * (max - 2);
  // Slow and calm: about 0.45 s per percent, a rare little trot.
  const sprint = Math.random() < 0.08;
  const ms = Math.max(1500, Math.abs(to - from) * (sprint ? 200 : 450));
  walker.classList.toggle("face-left", to < from);
  walker.classList.toggle("is-sprinting", sprint);
  walker.classList.add("is-walking");
  walker.style.transitionDuration = `${ms}ms`;
  walker.style.left = `${to.toFixed(1)}%`;
  window.setTimeout(() => {
    walker.classList.remove("is-walking", "is-sprinting");
  }, ms);
  return ms;
}
