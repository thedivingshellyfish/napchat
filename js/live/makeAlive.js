import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { randomItem } from "../util/randomItem.js";
import { ACTS, MOOD_ACTS } from "./liveActs.js";
import { motionPaused } from "./motionPaused.js";
import { lookAt } from "./lookAt.js";
import { lookAtElement } from "./lookAtElement.js";
import { flashClass } from "./flashClass.js";
import { spawnFx } from "./spawnFx.js";
import { startBlinking } from "./startBlinking.js";
import { playAct } from "./playAct.js";

/** After this long without any input, the cat lies down to sleep. */
const SLEEP_AFTER = 45_000;
/** Moves the cat does by itself when nobody needs it. */
const IDLE = Object.keys(ACTS).filter((id) => ACTS[id].idle);

/**
 * Bring an avatar to life. The cat breathes, blinks, sways its tail
 * and follows the mouse pointer with its eyes. Now and then it does
 * something by itself (steps, grooms, yawns, waves, wags). It can
 * jump, lie down and sleep; it purrs and kneads when petted, and
 * after 45 s without input it yawns, lies down and falls asleep.
 *
 * Animations follow the pause button: when paused, the cat only
 * changes its face and lies down without moving.
 *
 * @param {HTMLElement} box - the .live-cat box (see liveCat.js)
 * @param {object} options
 * @param {Function} options.draw - draw(mood): redraws the face
 * @param {string} options.name - the cat's name, for messages
 * @param {Function} [options.mood] - returns the normal mood
 * @param {Element} [options.pet] - button that pets the cat
 *   (default: the .live-cat-pet button inside the box)
 * @param {Function} [options.onLie] - told true/false when the cat
 *   lies down or sits up (e.g. to update a switch)
 * @param {object} [options.temper] - the card's temperament (see
 *   js/config/temperaments.js): its moves and how often it moves
 * @returns {object} controls: react, think, watch, act, lie, sleep,
 *   purr
 */
export function makeAlive(box, { draw, name, mood = () => "happy",
  pet = box.querySelector(".live-cat-pet"), onLie = () => {},
  temper = null }) {
  const own = temper?.acts?.length ? temper.acts : IDLE;
  const pace = temper?.pace || 1;
  const stop = new AbortController();
  const gone = () => {
    if (box.isConnected) return false;
    stop.abort();
    return true;
  };
  const has = (name) => box.classList.contains(name);
  let idle = 0;
  let busy = false;
  let quietSince = Date.now();
  const face = () => (has("is-sleeping") ? "sleep" : mood());

  /** Play a move; stand up first if the cat is lying. */
  const act = async (id) => {
    if (busy || !ACTS[id]) return;
    busy = true;
    if (has("is-lying") && !motionPaused()) {
      lie(false);
      await new Promise((ok) => window.setTimeout(ok, 600));
    }
    await playAct(box, id, draw, face);
    busy = false;
  };
  /** Lie down (true) or sit up again (false). */
  const lie = (down) => {
    box.classList.toggle("is-lying", down);
    onLie(down);
    if (!down && has("is-sleeping")) {
      box.classList.remove("is-sleeping");
      draw(mood());
    }
  };
  /** Yawn, lie down, close the eyes. */
  const sleep = async () => {
    if (has("is-sleeping")) return;
    await act("yawn");
    lie(true);
    box.classList.add("is-sleeping");
    draw("sleep");
  };
  // Mouse moves only keep the cat awake; a click or a key wakes it.
  const wake = (soft) => {
    window.clearTimeout(idle);
    quietSince = Date.now();
    if (has("is-sleeping") && !soft) {
      lie(false);
      draw("surprised");
      window.setTimeout(() => has("is-sleeping") || draw(mood()), 900);
    }
    idle = window.setTimeout(() => {
      if (!gone() && !has("is-thinking")) sleep();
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
    document.addEventListener(type, (event) => {
      if (gone()) return;
      // The move buttons decide themselves (e.g. "Sleep"), so they
      // only keep the cat awake.
      const own = event.target.closest?.("[data-move]");
      wake(type === "pointermove" || Boolean(own));
    }, on);
  }
  /** Purr: hearts, a happy little step, a message for screen readers. */
  const purr = () => {
    announce(t("live.purr", { name }));
    flashClass(box, "is-petted", 1600);
    if (!motionPaused()) spawnFx(box, "♥", 3);
    act("step");
  };
  pet?.addEventListener("click", purr, { signal: stop.signal });

  // Now and then, a little move by itself (only when sitting calmly).
  const daydream = () => {
    if (gone()) return;
    const calm = !busy && !has("is-lying") && !has("is-thinking");
    if (calm && !document.hidden && Date.now() - quietSince > 4000) {
      act(randomItem(own));
    }
    window.setTimeout(daydream, (8000 + Math.random() * 8000) * pace);
  };
  window.setTimeout(daydream, 6000);
  // While asleep, a "z" floats up every few seconds.
  const snore = () => {
    if (gone()) return;
    if (has("is-sleeping") && !motionPaused()) spawnFx(box, "z");
    window.setTimeout(snore, 2500);
  };
  snore();
  startBlinking(box);
  wake();

  return {
    act,
    lie,
    sleep,
    purr,
    /** Show a mood and play the fitting move (see MOOD_ACTS). */
    react(next) {
      box.classList.remove("is-thinking");
      lie(false);
      draw(next);
      act(MOOD_ACTS[next]);
    },
    /** Waiting for an answer: look up, the tail moves faster. */
    think(waiting) {
      box.classList.toggle("is-thinking", waiting);
      if (waiting) lie(false);
      if (waiting && !motionPaused()) spawnFx(box, "…");
    },
    /** Look at a thing on the page, e.g. the text box. */
    watch(target) {
      if (!motionPaused()) lookAtElement(box, target);
    },
  };
}
