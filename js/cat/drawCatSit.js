import { drawFace } from "./drawFace.js";
import { CAT_BODY as BODY } from "./catBody.js";

/** Soft shadow on the lower right side. */
const SHADE = "M150 118 C160 145 158 168 152 178 C136 183 120 185 104 " +
  "185 C128 176 146 150 150 118 Z";

/** The tail: starts behind the body and curls up on the right. */
const TAIL = "M146 174 C174 182 192 168 190 146 C189 132 180 124 171 128";

/**
 * One front leg: a line on the fur and a round paw at the bottom.
 *
 * @param {"l"|"r"} side - left or right (as seen on screen)
 * @returns {string} SVG group
 */
function leg(side) {
  const left = side === "l";
  const line = left ? "M80 148 Q78 164 82 176" : "M120 148 Q122 164 118 176";
  const x = left ? 82 : 118;
  // Pink pads: only shown when the paw is lifted (scss/_live.scss).
  return `<g class="cat-leg cat-leg--${side}">
    <path class="cat-line cat-leg-line" d="${line}"/>
    <ellipse class="cat-paw" cx="${x}" cy="181" rx="11" ry="7"/>
    <g class="cat-paw-pads"><circle class="cat-ear" cx="${x}" cy="183"
      r="3"/><circle class="cat-ear" cx="${x - 5}" cy="178.5" r="1.5"/>
      <circle class="cat-ear" cx="${x}" cy="177" r="1.5"/>
      <circle class="cat-ear" cx="${x + 5}" cy="178.5" r="1.5"/></g>
    </g>`;
}

/**
 * Draw a sitting cat, seen from the front (viewBox 0 0 200 200).
 *
 * The parts are groups, so a live avatar (js/live/) can move them:
 * .cat-tail-wrap, .cat-torso (body and ears), .cat-leg--l/--r
 * (front legs with paws), .cat-head (the face).
 * The legs come after the face, so a paw raised to wash the face
 * lies in front of the cheeks, not behind them.
 *
 * @param {string} mood - face mood, see drawEyes
 * @param {boolean} [wave=false] - raise one paw to say hello
 * @param {string} [pattern=""] - fur pattern (avatar), drawn on the fur
 * @returns {string} SVG elements (without the <svg> tag)
 */
export function drawCatSit(mood, wave = false, pattern = "") {
  const paw = wave
    ? `<ellipse class="cat-fur cat-outline" cx="152" cy="112"
        rx="13" ry="16"/>
       <circle class="cat-ear" cx="152" cy="116" r="5"/>
       <circle class="cat-ear" cx="145" cy="105" r="2.4"/>
       <circle class="cat-ear" cx="152" cy="102" r="2.4"/>
       <circle class="cat-ear" cx="159" cy="105" r="2.4"/>`
    : "";
  return `
    <g class="cat-tail-wrap"><path class="cat-tail-line" d="${TAIL}"/>
      <path class="cat-tail-fur" d="${TAIL}"/></g>
    <g class="cat-torso">
      <path class="cat-fur" d="${BODY}"/>
      ${pattern}
      <path class="cat-shade" d="${SHADE}"/>
      <path class="cat-outline cat-nofill" d="${BODY}"/>
      <path class="cat-ear" d="M59 41 L61 61 L78 54 Z"/>
      <path class="cat-ear" d="M145 40 L136 55 L150 62 Z"/>
      <path class="cat-chest" d="M90 126 Q100 134 110 126"/>
    </g>
    <g class="cat-head">${drawFace(100, 98, mood)}</g>
    ${leg("l")}${leg("r")}
    ${paw}`;
}
