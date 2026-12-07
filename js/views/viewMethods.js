import { t } from "../i18n/t.js";
import { loadMethods } from "./loadMethods.js";
import { methodCard } from "./methodCard.js";

/**
 * The page with all ready-made methods, each with its info and, if
 * there is one, the link to its ready-made setup.
 *
 * @returns {Promise<{title: string, html: string}>}
 */
export async function viewMethods() {
  const methods = await loadMethods();
  const cards = methods.map((m) => methodCard(m.id, m.meta)).join("");
  // If no method could be loaded, say so instead of an empty list.
  const list = cards
    ? `<ul class="cards">${cards}</ul>`
    : `<p class="note" role="status">${t("home.methodsFailed")}</p>`;
  const html = `<h1 id="page-title" tabindex="-1">${
      t("home.methodsTitle")}</h1>
    <p class="lead">${t("home.methodsLead")}</p>
    ${list}`;
  return { title: t("home.methodsTitle"), html };
}
