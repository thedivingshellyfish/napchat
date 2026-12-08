import { escapeHtml } from "./escapeHtml.js";
import { safeUrl } from "./safeUrl.js";
import { t } from "../i18n/t.js";

/**
 * Format one line of text: `code`, **bold**, *italic*, [links](url),
 * and for window drawings (renderMock) [[Button]] and [[!Button]]
 * (the one to click).
 *
 * The text is escaped first, so only these few formats can create HTML.
 * A backslash keeps a sign as it is: \* shows a plain star.
 *
 * @param {string} text - raw Markdown text
 * @returns {string} safe HTML
 */
export function renderInline(text) {
  const codes = [];
  // 0. "\*" etc.: hide the sign behind a marker, so it is not formatted.
  const kept = text.replace(/\\([*_`[\]])/g, (_, sign) =>
    `\u0001${sign.charCodeAt(0)}\u0001`);
  // 1. Keep `code` aside, so nothing inside it gets formatted.
  let html = escapeHtml(kept).replace(/`([^`]+)`/g, (_, code) => {
    codes.push(`<code>${code}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  // 2. Buttons in window drawings, before links: [[!Click me]]
  html = html.replace(/\[\[(!?)([^\]]+)\]\]/g, (_, click, label) =>
    click ? `<span class="mock-button mock-button--click">${label}` +
      `<span class="visually-hidden"> (${t("guide.click")})</span>` +
      '<span class="mock-hand" aria-hidden="true">👆</span></span>'
      : `<span class="mock-button">${label}</span>`);
  // 3. Links: [text](address)
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const href = safeUrl(url);
    const external = /^https?:/.test(href);
    const rel = external ? ' rel="noopener noreferrer"' : "";
    return `<a href="${href}"${rel}>${label}</a>`;
  });
  // 4. Bold, then italic.
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>");
  html = html.replace(/(^|\W)_([^_]+)_(?=\W|$)/g, "$1<em>$2</em>");
  // 5. Put the code back. (The markers are control signs on purpose.)
  // eslint-disable-next-line no-control-regex
  html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[i]);
  // 6. Turn the markers back into the plain sign (as an entity).
  // eslint-disable-next-line no-control-regex
  return html.replace(/\u0001(\d+)\u0001/g, "&#$1;");
}
