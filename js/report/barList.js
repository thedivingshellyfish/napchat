import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * A simple bar chart as a list: one row per entry with its name, a
 * bar and the number written next to it. One colour only, because
 * there is only one kind of data (no legend needed). Screen readers
 * read it as a normal list: "Pixel, 7".
 *
 * @param {{label: string, value: number}[]} rows - biggest first
 * @param {string} name - accessible name of the list
 * @returns {string} HTML
 */
export function barList(rows, name) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const items = rows.map((r) => {
    const label = escapeHtml(r.label);
    const width = Math.max(2, Math.round((r.value / max) * 100));
    return `<li class="bar-row" title="${label}: ${r.value}">
      <span class="bar-label">${label}</span>
      <span class="bar-track" aria-hidden="true"><span class="bar-fill"
        style="width:${width}%"></span></span>
      <span class="bar-value">${r.value}</span></li>`;
  }).join("");
  return `<ol class="bar-list" aria-label="${escapeHtml(name)}">${items}
    </ol>`;
}
