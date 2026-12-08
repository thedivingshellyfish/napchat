/**
 * Make imported or typed text safe to store: always a string,
 * no invisible control characters, not longer than `max`.
 * (Escaping for HTML happens later, when the text is shown.)
 *
 * @param {*} value - anything
 * @param {number} max - maximum length in characters
 * @returns {string} clean text
 */
export function cleanText(value, max) {
  if (typeof value !== "string") return "";
  // Keep line breaks and tabs, drop other control characters.
  // eslint-disable-next-line no-control-regex
  const text = value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,
    "");
  return text.slice(0, max);
}
