import { state } from "./state.js";
import { LINKS } from "./links.js";

/**
 * Point links to jellyqda pages (imprint, ...) to the version
 * in the current language. Links carry data-link="imprint" etc.
 */
export function updateExternalLinks() {
  for (const link of document.querySelectorAll("[data-link]")) {
    const entry = LINKS[link.dataset.link];
    if (entry) link.href = entry[state.lang] || entry.en;
  }
}
