import { inkFor } from "../util/inkFor.js";

/**
 * A row of round colour dots (radio buttons) for the avatar builder.
 * Smaller and calmer than chips: the name of the chosen colour stands
 * in the legend ("Fur: Cream"), every dot has its name as a hidden
 * label and a tooltip, and the chosen dot shows a ✓ – so the choice
 * is never shown by colour alone (WCAG 1.4.1).
 *
 * @param {string} name - field name, e.g. "av-fur"
 * @param {string} legend - group label, e.g. "Fur"
 * @param {{id: string, value: string, label: string}[]} options
 * @param {string} value - chosen id
 * @returns {string} HTML
 */
export function dotSwatches(name, legend, options, value) {
  const chosen = options.find((o) => o.id === value) || options[0];
  const dots = options.map((o) => `<label class="dot" title="${o.label}"
      style="--swatch:${o.value};--swatch-ink:${inkFor(o.value)}">
      <input type="radio" name="${name}" value="${o.id}"
        ${o.id === value ? "checked" : ""}>
      <span class="visually-hidden">${o.label}</span>
      <span class="dot-check" aria-hidden="true">✓</span></label>`)
    .join("");
  return `<fieldset class="field dots"><legend>${legend}:
    <span class="dot-current">${chosen.label}</span></legend>
    <div class="dot-row">${dots}</div></fieldset>`;
}
