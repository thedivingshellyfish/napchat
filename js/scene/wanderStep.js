import { randomItem } from "../util/randomItem.js";

/** Little things a cat does on its own while standing. */
const IDLE = ["hop", "stretch", "roll", "look", "wiggle"];

/**
 * One random move of one meadow cat: walk somewhere (sometimes with
 * a sprint) or do a little trick on the spot.
 *
 * Position is `left` in %, moved by a CSS transition; the cat looks
 * where it walks. Returns how long the move takes.
 * A cat only walks into free space between its neighbours, at least
 * one cat apart, and never past them. So cats never cover each other
 * and every cat stays easy to click (WCAG 2.5.8 Target Size).
 *
 * @param {HTMLElement} walker - the cat's wrapper (.walker)
 * @returns {number} milliseconds until the move is done
 */
export function wanderStep(walker) {
  const from = parseFloat(walker.style.left) || 50;
  // About one cat (80 px) in % of the meadow.
  const width = walker.parentElement.clientWidth || 800;
  const gap = 8000 / width;
  const [low, high] = freeSpace(walker, from, gap,
    Math.max(10, 100 - gap));
  if (Math.random() < 0.5 || high - low < 1) {
    const idle = randomItem(IDLE);
    walker.classList.add(`idle-${idle}`);
    window.setTimeout(() => walker.classList.remove(`idle-${idle}`), 1600);
    return 1600;
  }
  const to = low + Math.random() * (high - low);
  // Slow and calm: about 0.45 s per percent, a rare little trot.
  const sprint = Math.random() < 0.08;
  const ms = Math.max(1500, Math.abs(to - from) * (sprint ? 200 : 450));
  walker.classList.toggle("face-left", to < from);
  walker.classList.toggle("is-sprinting", sprint);
  walker.classList.add("is-walking");
  // While walking, the cat needs the whole way (see freeSpace).
  walker.dataset.from = from.toFixed(1);
  walker.style.transitionDuration = `${ms}ms`;
  walker.style.left = `${to.toFixed(1)}%`;
  window.setTimeout(() => {
    walker.classList.remove("is-walking", "is-sprinting");
    delete walker.dataset.from;
  }, ms);
  return ms;
}

/**
 * Where this cat may walk: from its left neighbour's way + gap to its
 * right neighbour's way − gap (a neighbour that is walking needs its
 * whole way, from start to goal), within the meadow (2 … max).
 */
function freeSpace(walker, from, gap, max) {
  let low = 2;
  let high = max;
  for (const other of walker.parentElement.querySelectorAll(".walker")) {
    if (other === walker) continue;
    const to = parseFloat(other.style.left) || 0;
    const start = parseFloat(other.dataset.from ?? to);
    const left = Math.min(start, to);
    const right = Math.max(start, to);
    if ((left + right) / 2 <= from) low = Math.max(low, right + gap);
    else high = Math.min(high, left - gap);
  }
  return [low, high];
}
