/**
 * Draw nose and mouth of a cat for one mood.
 *
 * @param {number} cx - x of the face centre
 * @param {number} cy - y of the face centre
 * @param {string} mood - "happy", "open", "sleep", "surprised", "sad",
 *   "yawn" (wide open mouth with tongue), "lick" (tongue out)
 * @returns {string} SVG elements
 */
export function drawMouth(cx, cy, mood) {
  const nose = `<path class="cat-nose"
    d="M${cx - 5} ${cy + 2} L${cx + 5} ${cy + 2} L${cx} ${cy + 7} Z"/>`;
  if (mood === "surprised") {
    return nose + `<ellipse class="cat-mouth" cx="${cx}" cy="${cy + 14}"
      rx="3.5" ry="4.5"/>`;
  }
  if (mood === "yawn") {
    return nose + `<ellipse class="cat-yawn" cx="${cx}" cy="${cy + 18}"
      rx="8" ry="11"/><ellipse class="cat-tongue" cx="${cx}"
      cy="${cy + 24}" rx="5" ry="3.5"/>`;
  }
  if (mood === "lick") {
    return nose + `<ellipse class="cat-tongue" cx="${cx + 2}"
      cy="${cy + 14}" rx="4" ry="5"/><path class="cat-mouth"
      d="M${cx - 10} ${cy + 9} Q${cx - 5} ${cy + 14} ${cx} ${cy + 9}
      Q${cx + 5} ${cy + 14} ${cx + 10} ${cy + 9}"/>`;
  }
  if (mood === "sad") {
    return nose + `<path class="cat-mouth" d="M${cx - 7} ${cy + 15}
      Q${cx} ${cy + 9} ${cx + 7} ${cy + 15}"/>`;
  }
  // The classic cat "w" mouth.
  return nose + `<path class="cat-mouth" d="M${cx - 10} ${cy + 9}
    Q${cx - 5} ${cy + 14} ${cx} ${cy + 9}
    Q${cx + 5} ${cy + 14} ${cx + 10} ${cy + 9}"/>`;
}
