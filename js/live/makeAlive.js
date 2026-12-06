import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { motionPaused } from "./motionPaused.js";
import { lookAt } from "./lookAt.js";
import { lookAtElement } from "./lookAtElement.js";
import { flashClass } from "./flashClass.js";
import { spawnFx } from "./spawnFx.js";
import { startBlinking } from "./startBlinking.js";

/** After this long without any input, the cat falls asleep. */
const SLEEP_AFTER = 45_000;

/**
 * Bring an avatar to life. The cat breathes and sways its tail (CSS),
 * blinks, follows the mouse pointer with its eyes, purrs when petted,
 * falls asleep when nobody does anything and wakes up again.
 *
 * Animations follow the pause button: when paused, the cat only
 * changes its face (that is content, not motion).
 *
 * @param {HTMLElement} box - the .live-cat box (see liveCat.js)
 * @param {object} options
 * @param {Function} options.draw - draw(mood): redraws the face
 * @param {string} options.name - the cat's name, for messages
 * @param {Function} [options.mood] - returns the normal mood
 * @param {Element} [options.pet] - button that pets the cat
 *   (default: the .live-cat-pet button inside the box)
 * @returns {{react: Function, think: Function, watch: Function}}
 */
export function makeAlive(box, { draw, name, mood = () => "happy",
  pet = box.querySelector(".live-cat-pet") }) {
  const stop = new AbortController();
  const gone = () => {
    if (box.isConnected) return false;
    stop.abort();
    return true;
  };
  let idle = 0;
  let face = mood();
  const show = (next) => {
    face = next;
    draw(next);
  };
  const wake = () => {
    window.clearTimeout(idle);
    if (box.classList.contains("is-sleeping")) {
      box.classList.remove("is-sleeping");
      show(mood());
      flashClass(box, "react-surprised", 900);
    }
    idle = window.setTimeout(() => {
      if (gone() || box.classList.contains("is-thinking")) return;
      box.classList.add("is-sleeping");
      show("sleep");
      if (!motionPaused()) spawnFx(box, "z", 3);
    }, SLEEP_AFTER);
  };
  const on = { signal: stop.signal, passive: true };
  let frame = 0;
  document.addEventListener("pointermove", (event) => {
    if (gone() || frame || motionPaused()) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      lookAt(box, event.clientX, event.clientY);
    });
  }, on);
  for (const type of ["pointerdown", "keydown", "pointermove"]) {
    document.addEventListener(type, () => gone() || wake(), on);
  }
  pet?.addEventListener("click", () => {
    const before = face;
    show("happy");
    flashClass(box, "is-petted", 1400);
    if (!motionPaused()) spawnFx(box, "♥", 3);
    announce(t("live.purr", { name }));
    window.setTimeout(() => {
      if (!box.classList.contains("is-sleeping")) show(before);
    }, 1400);
  }, { signal: stop.signal });
  startBlinking(box);
  wake();
  return {
    /** Show a mood and play the fitting little move. */
    react(next) {
      box.classList.remove("is-thinking", "is-sleeping");
      show(next);
      flashClass(box, `react-${next}`, 1200);
    },
    /** Waiting for an answer: look up, tail moves faster. */
    think(busy) {
      box.classList.toggle("is-thinking", busy);
      if (busy && !motionPaused()) spawnFx(box, "…");
    },
    /** Look at a thing on the page, e.g. the text box. */
    watch(target) {
      if (!motionPaused()) lookAtElement(box, target);
    },
  };
}
