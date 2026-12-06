/** Wide screens show the menu in one row, phones get a button. */
const PHONE = "(max-width: 47.99rem)";

/**
 * The menu: on phones a small "Menu" button opens a panel with the
 * links and the buttons (language, day/night, pause). It closes with
 * Escape, a click outside, or when a link is chosen.
 * Also marks the link of the current page (aria-current="page"), so
 * everyone sees and hears where they are.
 */
export function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.getElementById("site-menu");
  if (!toggle || !panel) return;
  const header = toggle.closest(".site-header");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () =>
    setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !header.classList.contains("menu-open")) {
      return;
    }
    setOpen(false);
    toggle.focus();
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
  window.matchMedia(PHONE).addEventListener("change", () => setOpen(false));
  const mark = () => {
    const hash = window.location.hash || "#/";
    // A single method belongs to "Methods".
    const page = hash.startsWith("#/method/") ? "#/methods" : hash;
    for (const link of panel.querySelectorAll(".main-nav a")) {
      const href = link.getAttribute("href");
      const here = href === "#/" ? page === "#/"
        : page === href || page.startsWith(href + "/");
      if (here) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    setOpen(false);
  };
  window.addEventListener("hashchange", mark);
  mark();
}
