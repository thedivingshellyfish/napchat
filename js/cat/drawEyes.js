/**
 * Draw the two eyes of a cat for one mood.
 *
 * Moods: "happy" (^ ^), "open" (dots), "sleep" (closed lines),
 * "surprised" (big dots), "sad" (dots with worried brows),
 * "yawn" (squeezed shut, > <), "lick" (like happy).
 * Later the avatar builder and the chat use the same moods.
 *
 * @param {number} cx - x of the face centre
 * @param {number} cy - y of the face centre
 * @param {string} mood - one of the moods above
 * @returns {string} SVG elements
 */
export function drawEyes(cx, cy, mood) {
  const y = cy - 6;
  return [cx - 21, cx + 21].map((x, side) => {
    if (mood === "happy" || mood === "lick") {
      return `<path class="cat-line" d="M${x - 6} ${y + 3}
        Q${x} ${y - 5} ${x + 6} ${y + 3}"/>`;
    }
    if (mood === "yawn") {
      const d = side === 0 ? 1 : -1;
      return `<path class="cat-line" d="M${x - 5 * d} ${y - 5}
        L${x + 4 * d} ${y} L${x - 5 * d} ${y + 5}"/>`;
    }
    if (mood === "sleep") {
      return `<path class="cat-line" d="M${x - 6} ${y}
        Q${x} ${y + 5} ${x + 6} ${y}"/>`;
    }
    const r = mood === "surprised" ? 5.5 : 4.5;
    let eye = `<circle class="cat-eye" cx="${x}" cy="${y}" r="${r}"/>
      <circle class="cat-glint" cx="${x + 1.5}" cy="${y - 1.5}" r="1.4"/>`;
    if (mood === "sad") {
      const tilt = side === 0 ? -1 : 1;
      eye += `<path class="cat-line" d="M${x - 6} ${y - 9 + tilt * 2}
        L${x + 6} ${y - 9 - tilt * 2}"/>`;
    }
    return eye;
  }).join("");
}
