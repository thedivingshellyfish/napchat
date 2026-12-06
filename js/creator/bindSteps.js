import { sessionSet } from "../util/sessionSet.js";
import { CREATOR_STEPS } from "./creatorSteps.js";

/**
 * Make the creator steps work: a click on a step in the list, or on
 * "Back" / "Next", opens that step and puts the focus on its heading
 * (so screen readers and keyboard users start at the top of it).
 * The open step is kept in this browser tab ("creator.step").
 *
 * @param {HTMLElement} root - element around list and form
 */
export function bindSteps(root) {
  root.addEventListener("click", (event) => {
    const id = event.target.closest("[data-step-go]")?.dataset.stepGo;
    if (!id || !CREATOR_STEPS.includes(id)) return;
    root.querySelectorAll("[data-creator-step]").forEach((panel) => {
      panel.hidden = panel.dataset.creatorStep !== id;
    });
    root.querySelectorAll(".creator-nav-step").forEach((step) => {
      if (step.dataset.stepGo === id) {
        step.setAttribute("aria-current", "step");
      } else step.removeAttribute("aria-current");
    });
    sessionSet("creator.step", id);
    const heading = document.getElementById(`c-step-${id}`);
    heading.focus({ preventScroll: true });
    // After "Next" at the bottom of a long step: back to the top.
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
  });
}
