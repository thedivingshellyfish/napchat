import { ACTS } from "./liveActs.js";
import { motionPaused } from "./motionPaused.js";
import { flashClass } from "./flashClass.js";

/**
 * Play one move of a live cat, e.g. "jump" or "groom".
 *
 * Puts the class act-<id> on the box and, if the move has its own
 * face (yawn, groom …), shows that face meanwhile. While animations
 * are paused, nothing moves and the promise ends at once.
 *
 * @param {HTMLElement} box - the .live-cat box
 * @param {string} id - move id from ACTS
 * @param {Function} draw - draw(mood): redraws the face
 * @param {Function} back - returns the face to show afterwards
 * @returns {Promise<void>} resolves when the move is over
 */
export function playAct(box, id, draw, back) {
  const act = ACTS[id];
  if (!act || motionPaused()) return Promise.resolve();
  if (act.face) draw(act.face);
  flashClass(box, `act-${id}`, act.ms);
  return new Promise((done) => {
    window.setTimeout(() => {
      if (act.face) draw(back());
      done();
    }, act.ms);
  });
}
