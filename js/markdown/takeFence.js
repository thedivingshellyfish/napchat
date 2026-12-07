import { escapeHtml } from "./escapeHtml.js";
import { t } from "../i18n/t.js";

/**
 * Read a code block between ``` lines.
 *
 * Used e.g. for system prompts and addresses that people copy, so
 * every block gets a "Copy" button (see js/app/initCopyButtons.js).
 * "```terminal" shows what a window prints (e.g. the start window):
 * a terminal look, nothing to copy.
 *
 * @param {string[]} lines - all lines
 * @param {number} start - index of the opening ```
 * @returns {{html: string, next: number}} HTML and the next line index
 */
export function takeFence(lines, start) {
  const code = [];
  let i = start + 1;
  while (i < lines.length && !/^```/.test(lines[i])) {
    code.push(lines[i]);
    i += 1;
  }
  const body = escapeHtml(code.join("\n"));
  if (/^```terminal/.test(lines[start])) {
    const html = `<figure class="terminal"><figcaption
      class="visually-hidden">${t("guide.terminal")}</figcaption>
      <pre tabindex="0"><code>${body}</code></pre></figure>`;
    return { html, next: i + 1 };
  }
  const html = `<div class="code-box">
    <pre tabindex="0"><code>${body}</code></pre>
    <button type="button" class="button button--ghost button--small
      code-copy" data-action="copy-code">${t("code.copy")}</button>
  </div>`;
  return { html, next: i + 1 };
}
