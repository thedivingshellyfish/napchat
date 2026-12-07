import { t } from "../i18n/t.js";
import { guessOs } from "./guessOs.js";
import { sessionGet } from "../util/sessionGet.js";
import { sessionSet } from "../util/sessionSet.js";

/**
 * Make the step guides on a page work (see js/markdown/renderGuide.js
 * and renderGuides.js):
 * - tabs (Windows / macOS / Linux): click or arrow keys; the reader's
 *   system is chosen first, a choice is kept for this tab;
 * - each guide: "Back / Next", dots and "Step 2 of 6"; the row can
 *   also be swiped or scrolled with the arrow keys;
 * - printing opens all help cards and shows all steps.
 *
 * @param {HTMLElement} [root=document] - where the guides are
 */
export function bindGuides(root = document) {
  for (const box of root.querySelectorAll(".guides")) bindTabs(box);
  for (const guide of root.querySelectorAll(".guide")) bindSteps(guide);
  if (printing) return;
  printing = true;
  window.addEventListener("beforeprint", () => {
    for (const card of document.querySelectorAll("details.problem")) {
      card.open = true;
    }
  });
}

/** The print listener is added once for the whole page. */
let printing = false;

/** Tabs: one guide visible, the reader's system first. */
function bindTabs(box) {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const show = (tab, focus) => {
    for (const other of tabs) {
      const on = other === tab;
      other.setAttribute("aria-selected", String(on));
      other.tabIndex = on ? 0 : -1;
      document.getElementById(other.getAttribute("aria-controls"))
        .hidden = !on;
    }
    if (focus) tab.focus();
  };
  const wanted = sessionGet("guideOs") || guessOs();
  show(tabs.find((tab) => tab.dataset.os === wanted) || tabs[0], false);
  box.classList.add("guides--tabs");
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      show(tab, false);
      sessionSet("guideOs", tab.dataset.os);
    });
    tab.addEventListener("keydown", (event) => {
      const k = tabs.indexOf(tab);
      const to = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0,
        End: tabs.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      show(next, true);
      sessionSet("guideOs", next.dataset.os);
    });
  }
}

/** One guide: move step by step, keep status and dots up to date. */
function bindSteps(guide) {
  const track = guide.querySelector(".guide-track");
  const cards = [...guide.querySelectorAll(".step-card")];
  const dots = [...guide.querySelectorAll("[data-step-dot]")];
  const status = guide.querySelector(".guide-status");
  const [back, next] = guide.querySelectorAll("[data-guide-move]");
  if (!cards.length) return;
  let current = -1;
  const still = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("motion-paused");
  const go = (k) => {
    const card = cards[Math.max(0, Math.min(cards.length - 1, k))];
    track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft,
      behavior: still() ? "auto" : "smooth" });
  };
  const update = () => {
    const width = cards[0].offsetWidth || 1;
    const k = Math.round(track.scrollLeft / width);
    const at = Math.max(0, Math.min(cards.length - 1, k));
    back.disabled = at === 0;
    next.disabled = at === cards.length - 1;
    // As high as this step: a short step leaves no empty space.
    track.style.height = `${cards[at].offsetHeight}px`;
    if (at === current) return;
    current = at;
    status.textContent = t("guide.stepOf",
      { n: String(at + 1), total: String(cards.length) });
    dots.forEach((dot, d) => dot.setAttribute("aria-current",
      d === at ? "step" : "false"));
  };
  back.addEventListener("click", () => go(current - 1));
  next.addEventListener("click", () => go(current + 1));
  for (const dot of dots) {
    dot.addEventListener("click", () => go(Number(dot.dataset.stepDot)));
  }
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}
