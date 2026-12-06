/**
 * The moves a live cat knows. Each move is a CSS class "act-<id>" on
 * the .live-cat box (scss/_live.scss) for `ms` milliseconds.
 * `face`: the face during the move (empty = keep the current one).
 * `idle`: the cat may do it by itself now and then.
 * Names for buttons and screen readers: UI keys "live.move.<id>" and
 * "live.did.<id>".
 */
export const ACTS = {
  jump: { ms: 1000, face: "", idle: false },
  wave: { ms: 1800, face: "open", idle: true },
  step: { ms: 1600, face: "happy", idle: true },
  groom: { ms: 2400, face: "lick", idle: true },
  yawn: { ms: 2000, face: "yawn", idle: true },
  wag: { ms: 1500, face: "", idle: true },
  tilt: { ms: 1400, face: "open", idle: true },
  droop: { ms: 1800, face: "sad", idle: false },
};

/** Which move fits which mood of a bot answer (js/chat/guessMood). */
export const MOOD_ACTS = {
  happy: "jump", surprised: "jump", open: "tilt", sad: "droop",
  sleep: "yawn",
};
