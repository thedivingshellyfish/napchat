import { lookAt } from "./lookAt.js";

/**
 * Let a live cat look at a thing on the page, e.g. the chat input.
 *
 * @param {HTMLElement} box - the .live-cat box
 * @param {Element|null} target - what the cat looks at
 */
export function lookAtElement(box, target) {
  if (!target) return;
  const rect = target.getBoundingClientRect();
  lookAt(box, rect.left + rect.width / 2, rect.top + rect.height / 2);
}
