/**
 * Keep the menu at the top of the screen (CSS: position sticky) and
 * help the rest of the page to make room for it.
 *
 * - Writes the header height into the CSS variable --header-h on
 *   <html>. Other sticky parts and the scroll padding use it, so
 *   nothing hides behind the menu (WCAG 2.4.11 Focus Not Obscured).
 * - When the header is not sticky (very low windows, see
 *   scss/_header.scss), --header-h is 0.
 * - Adds .is-stuck once the page is scrolled: a soft shadow shows
 *   that the content slides under the menu.
 */
export function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const root = document.documentElement;
  const measure = () => {
    const sticky = getComputedStyle(header).position === "sticky";
    const height = sticky ? header.offsetHeight : 0;
    root.style.setProperty("--header-h", `${height}px`);
  };
  const mark = () => {
    header.classList.toggle("is-stuck", window.scrollY > 4);
  };
  new ResizeObserver(measure).observe(header);
  window.addEventListener("resize", measure);
  window.addEventListener("scroll", mark, { passive: true });
  measure();
  mark();
}
