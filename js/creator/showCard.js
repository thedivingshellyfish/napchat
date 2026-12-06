import { creatorState } from "./creatorState.js";

/**
 * Open card number i in the creator's slide show, without redrawing:
 * show its form and press its button in the card menu.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {number} i - card to open (0 = first)
 */
export function showCard(form, i) {
  const sets = [...form.querySelectorAll(".card-fieldset")];
  const n = Math.max(0, Math.min(i, sets.length - 1));
  creatorState.card = n;
  sets.forEach((set, k) => { set.hidden = k !== n; });
  form.querySelectorAll("[data-card-go]").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(Number(tab.dataset.cardGo)
      === n));
  });
}
