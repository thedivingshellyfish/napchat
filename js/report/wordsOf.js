/**
 * Split a text into lower-case words (letters and digits only).
 * "Wow, Pixel's cat!" → ["wow", "pixel's", "cat"]
 *
 * @param {string} text - any text
 * @returns {string[]} words
 */
export function wordsOf(text) {
  return text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)
    || [];
}
