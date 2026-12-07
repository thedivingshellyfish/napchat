import { PAGES } from "../app/pages.js";
import { loadMarkdown } from "../markdown/loadMarkdown.js";
import { fallbackNote } from "./fallbackNote.js";
import { viewNotFound } from "./viewNotFound.js";
import { bindGuides } from "./bindGuides.js";

/**
 * Show a simple text page (about, privacy, accessibility, ...).
 *
 * @param {string} id - page id from PAGES
 * Step guides and help cards on the page get their buttons working
 * (bindGuides).
 *
 * @returns {Promise<{title: string, html: string, bind: Function}>}
 */
export async function viewPage(id) {
  if (!PAGES.includes(id)) return viewNotFound();
  const file = await loadMarkdown(`pages/${id}`);
  if (!file) return viewNotFound();
  const html = `${fallbackNote(file.fallback)}
    <article class="prose prose--page"
      ${file.fallback ? 'lang="en"' : ""}>${file.html}</article>`;
  return { title: file.meta.title || id, html,
    bind: () => bindGuides() };
}
