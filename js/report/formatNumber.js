/**
 * Write a number the way people in the current language read it:
 * 1.5 → "1,5" in German. Small numbers keep up to two decimals,
 * big ones none.
 *
 * @param {number} value - number
 * @returns {string} formatted number
 */
export function formatNumber(value) {
  const digits = value < 10 ? 2 : value < 100 ? 1 : 0;
  return new Intl.NumberFormat(document.documentElement.lang,
    { maximumFractionDigits: digits }).format(value);
}
