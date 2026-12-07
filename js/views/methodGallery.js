import { t } from "../i18n/t.js";
import { galleryCard } from "./galleryCard.js";

/**
 * The method gallery on the start page: one row of cards to swipe
 * (or scroll with the arrow buttons / arrow keys), ending with a
 * card that leads to all methods. See bindGallery.
 *
 * @param {{id: string, meta: object}[]} methods - loaded methods
 * @returns {string} HTML
 */
export function methodGallery(methods) {
  const cards = methods.map((m) => galleryCard(m.id, m.meta)).join("");
  return `<section class="gallery-section"
      aria-labelledby="gallery-title">
    <div class="gallery-head">
      <h2 id="gallery-title">${t("home.galleryTitle")}</h2>
      <div class="gallery-buttons">
        <button type="button" class="icon-button" data-gallery="-1"
          aria-controls="gallery" aria-label="${t("home.galleryPrev")}">
          <span aria-hidden="true">←</span></button>
        <button type="button" class="icon-button" data-gallery="1"
          aria-controls="gallery" aria-label="${t("home.galleryNext")}">
          <span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div class="gallery" id="gallery" tabindex="0" role="region"
      aria-labelledby="gallery-title">
      <ul class="gallery-list">${cards}
        <li class="gallery-card gallery-card--all">
          <span class="gallery-icon" aria-hidden="true">📚</span>
          <h3><a href="#/methods">${t("home.galleryAll")}</a></h3>
          <p>${t("home.galleryAllText")}</p>
        </li>
      </ul>
    </div>
  </section>`;
}
