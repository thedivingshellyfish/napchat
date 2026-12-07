import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * A labelled text field (one line or several lines).
 *
 * The hint is linked with aria-describedby, so screen readers read it
 * together with the label (WCAG 1.3.1, 3.3.2).
 *
 * @param {object} o
 * @param {string} o.id - id and name of the field
 * @param {string} o.label - visible label
 * @param {string} o.value - current value
 * @param {string} [o.hint] - short help text
 * @param {number} [o.rows] - if set: a multi-line field
 * @param {number} [o.max] - maximum length
 * @param {string} [o.type="text"] - input type (text, url, number)
 * @param {string} [o.list] - id of a <datalist> with suggestions
 * @returns {string} HTML
 */
export function fieldText({ id, label, value, hint, rows, max, type,
  list }) {
  const describe = hint ? ` aria-describedby="${id}-hint"` : "";
  const limit = (max ? ` maxlength="${max}"` : "") +
    (list ? ` list="${list}" autocomplete="off"` : "");
  const safe = escapeHtml(value ?? "");
  const input = rows
    ? `<textarea id="${id}" name="${id}" rows="${rows}"${limit}` +
      `${describe}>${safe}</textarea>`
    : `<input id="${id}" name="${id}" type="${type || "text"}"` +
      ` value="${safe}"${limit}${describe}>`;
  const help = hint
    ? `<p class="field-hint" id="${id}-hint">${hint}</p>` : "";
  return `<div class="field"><label for="${id}">${label}</label>` +
    `${help}${input}</div>`;
}
