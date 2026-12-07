/**
 * Make the gallery arrows work: scroll by one card, and switch an
 * arrow off at the start or the end. If all cards fit, the arrows
 * are hidden. The row itself can also be swiped or scrolled with
 * the arrow keys (it has tabindex="0").
 */
export function bindGallery() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;
  const buttons = document.querySelectorAll("[data-gallery]");
  const update = () => {
    const max = gallery.scrollWidth - gallery.clientWidth;
    for (const button of buttons) {
      const forward = button.dataset.gallery === "1";
      button.disabled = forward ? gallery.scrollLeft >= max - 2
        : gallery.scrollLeft <= 2;
    }
    buttons[0]?.parentElement.toggleAttribute("hidden", max <= 2);
  };
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const card = gallery.querySelector(".gallery-card");
      const step = card ? card.offsetWidth + 16 : gallery.clientWidth;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      gallery.scrollBy({ left: step * Number(button.dataset.gallery),
        behavior: still ? "auto" : "smooth" });
    });
  }
  gallery.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(gallery);
  update();
}
