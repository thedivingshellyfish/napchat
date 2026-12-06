import { FURS, EYES, NOSES } from "./avatarParts.js";
import { ITEMS } from "./itemShapes.js";
import { drawPattern } from "./drawPattern.js";
import { drawBackground } from "./drawBackground.js";
import { drawCatSit } from "../cat/drawCatSit.js";

/**
 * Draw a designed cat avatar as SVG.
 *
 * Colours are set as CSS variables on the SVG, so the cat drawing
 * stays the same code as everywhere else. Items carry data-item (their
 * number) so they can be dragged in the builder. Groups (.cat-all,
 * .av-layer) let a live avatar move cat and extras together.
 *
 * @param {object} avatar - validated avatar
 * @param {object} [options]
 * @param {string} [options.mood] - face to show (default: avatar.mood)
 * @param {number} [options.selected=-1] - item to mark as chosen
 * @param {string} [options.id="av"] - unique id prefix on the page
 * @param {string} [options.label=""] - text alternative; "" = decoration
 * @param {boolean} [options.scene=true] - draw the background scene
 * @returns {string} SVG markup
 */
export function drawAvatar(avatar, { mood, selected = -1, id = "av",
  label = "", scene = true } = {}) {
  const fur = FURS.find((f) => f.id === avatar.fur);
  const eye = EYES.find((e) => e.id === avatar.eyes).value;
  const nose = NOSES.find((n) => n.id === avatar.nose).value;
  const items = (back) => avatar.items.map((item, k) => {
    const shape = ITEMS.find((s) => s.id === item.id);
    if (Boolean(shape.back) !== back) return "";
    const mark = k === selected ? `<circle class="av-selected" r="34"/>`
      : "";
    return `<g class="av-item" data-item="${k}" transform="translate(` +
      `${item.x} ${item.y}) scale(${item.size})">${shape.svg}${mark}</g>`;
  }).join("");
  // White socks also colour the paws.
  const paw = avatar.pattern === "socks" ? ";--paw:#fffaf0" : "";
  const a11y = label ? `role="img" aria-label="${label}"`
    : `aria-hidden="true" focusable="false"`;
  return `<svg class="cat-svg avatar-svg" viewBox="0 0 200 200" ${a11y}
    style="--fur:${fur.fur};--fur-shade:${fur.shade};--eye:${eye};` +
    `--nose:${nose}${paw}">
    ${scene ? drawBackground(avatar.bg, `${id}-scene`) : ""}
    <g class="cat-all">
    <g class="av-layer">${items(true)}</g>
    ${drawCatSit(mood || avatar.mood, false,
      drawPattern(avatar.pattern, `${id}-clip`))}
    <g class="av-layer">${items(false)}</g>
    </g>
  </svg>`;
}
