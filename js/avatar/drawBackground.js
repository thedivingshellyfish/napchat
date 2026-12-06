/**
 * Draw the scene behind the avatar cat (SVG, viewBox 0 0 200 200).
 *
 * The scenes move gently (clouds drift, stars twinkle, bubbles rise);
 * the moves are CSS classes "av-bg-…" in scss/_avatar-bg.scss, so
 * the pause button stops them. In a saved SVG file they stand still.
 * "plain" draws nothing: the box behind the cat shows.
 *
 * @param {string} bg - scene id, see BACKGROUNDS in avatarParts.js
 * @param {string} id - unique id prefix (gradients must not clash)
 * @returns {string} SVG elements
 */
export function drawBackground(bg, id) {
  if (!bg || bg === "plain") return "";
  // A list of [x, y, size, delay] for repeated small things.
  const many = (list, draw) => list.map(([x, y, r, d]) =>
    draw(x, y, r, `style="animation-delay:-${d}s"`)).join("");
  const sky = (top, bottom) => `<defs>
    <linearGradient id="${id}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${top}"/>
      <stop offset="1" stop-color="${bottom}"/></linearGradient>
    <clipPath id="${id}-bgclip"><rect width="200" height="200" rx="22"/>
    </clipPath></defs>
    <rect width="200" height="200" rx="22" fill="url(#${id}-bg)"/>`;
  const cloud = (x, y, d) => `<g class="av-bg-cloud"
    style="animation-delay:-${d}s"><g transform="translate(${x} ${y})">
    <ellipse cx="0" cy="0" rx="20" ry="8" fill="#fff"/>
    <ellipse cx="-6" cy="-6" rx="10" ry="8" fill="#fff"/>
    <ellipse cx="7" cy="-5" rx="8" ry="7" fill="#fff"/></g></g>`;
  const scenes = {
    meadow: () => `${sky("#bfe3ff", "#f1f9ff")}
      <g clip-path="url(#${id}-bgclip)">
      <circle class="av-bg-sun" cx="166" cy="34" r="13" fill="#ffe08a"/>
      ${cloud(30, 38, 0)}${cloud(60, 70, 15)}
      <path d="M0 158 Q55 134 105 150 T200 144 V200 H0 Z"
        fill="#b5e08c"/>
      <path d="M0 176 Q70 160 130 172 T200 168 V200 H0 Z"
        fill="#9fd477"/></g>`,
    night: () => `${sky("#262a5c", "#4a3a7e")}
      <g clip-path="url(#${id}-bgclip)">
      ${many([[22, 28, 2.2, 0], [48, 60, 1.6, 1.1], [86, 22, 1.8, 2.3],
        [128, 52, 1.5, 0.6], [180, 74, 2, 1.7], [20, 96, 1.5, 2.8],
        [178, 118, 1.7, 0.3], [110, 14, 1.4, 3.2]],
        (x, y, r, delay) => `<circle class="av-bg-star" ${delay}
          cx="${x}" cy="${y}" r="${r}" fill="#fff6c8"/>`)}
      <circle cx="160" cy="34" r="13" fill="#fff2b3"/>
      <circle cx="166" cy="30" r="11" fill="#2a2d61"/>
      <path d="M0 170 Q60 152 120 166 T200 160 V200 H0 Z"
        fill="#33306a"/></g>`,
    rainbow: () => `${sky("#fff7fb", "#f6efff")}
      <g clip-path="url(#${id}-bgclip)" fill="none" stroke-width="11">
      ${["#f4a3a8", "#f8c99a", "#f6e39c", "#b9e2b2", "#a7c9f0",
        "#c8b2ec"].map((c, k) => `<circle class="av-bg-arc"
          style="animation-delay:-${k * 0.5}s" cx="100" cy="205"
          r="${150 - k * 11}" stroke="${c}"/>`).join("")}
      ${many([[34, 150, 1, 0], [166, 140, 0.8, 2.2], [150, 175, 0.7, 4]],
        (x, y, r, delay) => `<g class="av-bg-float" ${delay}><path
          transform="translate(${x} ${y}) scale(${r})"
          d="M0 4 C-7 -2 -4 -8 0 -4 C4 -8 7 -2 0 4 Z"
          fill="#f39ab8" stroke="none"/></g>`)}</g>`,
    sea: () => `${sky("#c4ebf7", "#73b9dc")}
      <g clip-path="url(#${id}-bgclip)">
      ${many([[30, 190, 4, 0], [52, 196, 2.5, 2.4], [150, 192, 3.5, 1.2],
        [172, 198, 2.5, 3.6], [96, 200, 2, 4.8]],
        (x, y, r, delay) => `<circle class="av-bg-bubble" ${delay}
          cx="${x}" cy="${y}" r="${r}" fill="#ffffff66"
          stroke="#fff" stroke-width="1"/>`)}
      <path class="av-bg-weed" d="M18 200 Q10 180 20 165 Q28 150 18 135"
        fill="none" stroke="#3f9a6e" stroke-width="5"
        stroke-linecap="round"/>
      <path class="av-bg-weed" style="animation-delay:-1.5s"
        d="M184 200 Q192 182 182 168 Q174 156 184 142" fill="none"
        stroke="#4fae7d" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="100" cy="206" rx="130" ry="22" fill="#f3deb0"/></g>`,
  };
  const scene = scenes[bg];
  return scene ? `<g class="av-bg">${scene()}</g>` : "";
}
