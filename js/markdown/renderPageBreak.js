/**
 * A page break for paper (":::newpage" and ":::" right after it):
 * what follows starts on a new A4 page, e.g. a second sheet. On
 * screen nothing shows.
 *
 * @returns {string} HTML
 */
export function renderPageBreak() {
  return '<div class="page-break" aria-hidden="true"></div>';
}
