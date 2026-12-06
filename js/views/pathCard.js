import { t } from "../i18n/t.js";

/**
 * One "where do you want to start?" link on the start page.
 * The whole box is the link, so it is one big, easy target.
 *
 * @param {string} id - text key part, e.g. "try"
 * @param {string} href - where the link goes
 * @param {string} icon - a small picture (emoji), hidden from
 *   screen readers
 * @returns {string} HTML
 */
export function pathCard(id, href, icon) {
  return `<li><a class="path" href="${href}">
    <span class="path-icon" aria-hidden="true">${icon}</span>
    <span class="path-title">${t(`home.path.${id}.title`)}</span>
    <span class="path-text">${t(`home.path.${id}.text`)}</span>
  </a></li>`;
}
