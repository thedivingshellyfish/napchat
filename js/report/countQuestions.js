/**
 * Count the questions in a text: every "?" that ends a sentence
 * ("Really?! Why?" = 2). Several "???" count once.
 *
 * @param {string} text - any text
 * @returns {number} number of questions
 */
export function countQuestions(text) {
  return (text.match(/\?+[!]*/g) || []).length;
}
