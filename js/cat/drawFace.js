import { drawEyes } from "./drawEyes.js";
import { drawMouth } from "./drawMouth.js";

/**
 * Draw a whole cat face: blush, eyes, nose, mouth, whiskers.
 *
 * Wrapped in groups, so a live cat (js/live/) can move them:
 * .cat-face (whole face, looks around), .cat-eyes (look further),
 * .cat-lids (blink). Without js/live they change nothing.
 *
 * @param {number} cx - x of the face centre
 * @param {number} cy - y of the face centre
 * @param {string} mood - see drawEyes
 * @returns {string} SVG elements
 */
export function drawFace(cx, cy, mood) {
  const blush = [cx - 32, cx + 32].map((x) =>
    `<ellipse class="cat-blush" cx="${x}" cy="${cy + 8}"
      rx="10" ry="6.5"/>`).join("");
  const whiskers = `<path class="cat-whisker"
    d="M${cx - 68} ${cy - 2} L${cx - 50} ${cy + 1}
       M${cx - 68} ${cy + 9} L${cx - 50} ${cy + 7}
       M${cx + 50} ${cy + 1} L${cx + 68} ${cy - 2}
       M${cx + 50} ${cy + 7} L${cx + 68} ${cy + 9}"/>`;
  return `<g class="cat-face">${blush}
    <g class="cat-eyes"><g class="cat-lids">${drawEyes(cx, cy, mood)}
    </g></g>${drawMouth(cx, cy, mood)}${whiskers}</g>`;
}
