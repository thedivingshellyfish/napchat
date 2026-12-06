import { sessionSet } from "../util/sessionSet.js";

/** Keys that move between tabs → step (Home / End: first / last). */
const STEPS = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 };

/**
 * Make the builder tabs work: click or Enter opens a tab, arrow keys
 * move to the next one, Home and End jump to the first and last.
 * The open tab is kept in this browser tab ("studio.tab").
 *
 * @param {HTMLElement} list - the element with role="tablist"
 */
export function bindTabs(list) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const open = (tab, focus) => {
    tabs.forEach((other) => {
      const on = other === tab;
      other.setAttribute("aria-selected", String(on));
      other.tabIndex = on ? 0 : -1;
      document.getElementById(other.getAttribute("aria-controls"))
        .hidden = !on;
    });
    if (focus) tab.focus();
    sessionSet("studio.tab", tab.id.replace("tab-", ""));
  };
  list.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) open(tab, false);
  });
  list.addEventListener("keydown", (event) => {
    const now = tabs.indexOf(document.activeElement);
    if (now < 0) return;
    let next = null;
    if (event.key in STEPS) {
      next = (now + STEPS[event.key] + tabs.length) % tabs.length;
    } else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    open(tabs[next], true);
  });
}
