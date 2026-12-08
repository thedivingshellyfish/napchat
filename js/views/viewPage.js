import { PAGES } from "../app/pages.js";
import { loadMarkdown } from "../markdown/loadMarkdown.js";
import { fallbackNote } from "./fallbackNote.js";
import { viewNotFound } from "./viewNotFound.js";
import { bindGuides } from "./bindGuides.js";
import { t } from "../i18n/t.js";

/**
 * Show a simple text page (about, privacy, accessibility, ...).
 *
 * @param {string} id - page id from PAGES
 * Step guides and help cards on the page get their buttons working
 * (bindGuides). Sheets to print (front matter "print: true", e.g.
 * the info sheets) get a print button.
 *
 * @returns {Promise<{title: string, html: string, bind: Function}>}
 */
export async function viewPage(id) {
  if (!PAGES.includes(id)) return viewNotFound();
  const file = await loadMarkdown(`pages/${id}`);
  if (!file) return viewNotFound();
  const print = file.meta.print === "true" ? `<p class="no-print">
    <button type="button" class="button button--small button--ghost"
      data-action="print">${t("content.print")}</button></p>` : "";
  const html = `${fallbackNote(file.fallback)}${print}
    <article class="prose prose--page"
      ${file.fallback ? 'lang="en"' : ""}>${file.html}</article>`;
  return { title: file.meta.title || id, html,
    bind: () => bindGuides() };
}
