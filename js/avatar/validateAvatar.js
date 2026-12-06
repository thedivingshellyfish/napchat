import { FURS, EYES, NOSES, PATTERNS, MOODS, BACKGROUNDS }
  from "./avatarParts.js";
import { ITEMS } from "./itemShapes.js";
import { makeAvatar } from "./makeAvatar.js";
import { pickFrom } from "../util/pickFrom.js";
import { clampNumber } from "../util/clampNumber.js";

/**
 * Turn anything into a valid avatar: known choices only, items on the
 * cat, sizes in range, at most 30 items.
 *
 * @param {*} raw - saved or imported avatar
 * @param {number} i - card position (for the default fur)
 * @returns {object} avatar
 */
export function validateAvatar(raw, i) {
  const base = makeAvatar(i);
  const a = raw && typeof raw === "object" ? raw : {};
  const ids = (list) => list.map((x) => x.id ?? x);
  const items = (Array.isArray(a.items) ? a.items : []).slice(0, 30)
    .filter((it) => it && ids(ITEMS).includes(it.id))
    .map((it) => ({
      id: it.id,
      x: Math.round(clampNumber(it.x, 0, 200, 100)),
      y: Math.round(clampNumber(it.y, 0, 200, 100)),
      size: Math.round(clampNumber(it.size, 0.5, 2, 1) * 10) / 10,
    }));
  return {
    fur: pickFrom(a.fur, ids(FURS), base.fur),
    eyes: pickFrom(a.eyes, ids(EYES), base.eyes),
    nose: pickFrom(a.nose, ids(NOSES), base.nose),
    pattern: pickFrom(a.pattern, PATTERNS, base.pattern),
    mood: pickFrom(a.mood, MOODS, base.mood),
    bg: pickFrom(a.bg, BACKGROUNDS, base.bg),
    items,
  };
}
