import { state } from "./state.js";
import { loadUiStrings } from "../i18n/loadUiStrings.js";
import { detectLanguage } from "../i18n/detectLanguage.js";
import { setLanguage } from "../i18n/setLanguage.js";
import { initLanguageButtons } from "../i18n/initLanguageButtons.js";
import { initTheme } from "../theme/initTheme.js";
import { initMotion } from "../theme/initMotion.js";
import { buildSky } from "../scene/buildSky.js";
import { buildMeadow } from "../scene/buildMeadow.js";
import { initSkipLink } from "./initSkipLink.js";
import { initStickyHeader } from "./initStickyHeader.js";
import { initMenu } from "./initMenu.js";
import { initPrintButtons } from "./initPrintButtons.js";
import { initCopyButtons } from "./initCopyButtons.js";
import { initEndWorkshop } from "./initEndWorkshop.js";
import { VERSION } from "./version.js";
import { initOffline } from "./initOffline.js";
import { updateExternalLinks } from "./updateExternalLinks.js";
import { startRouter } from "../router/startRouter.js";
import { renderRoute } from "../router/renderRoute.js";

/**
 * Start napchat.
 *
 * Order matters: texts first (everything shows words), then look,
 * then the decorations, then the page itself.
 */
async function main() {
  const lang = detectLanguage();
  // Both text files load at the same time, not one after the other.
  loadUiStrings(lang);
  state.fallback = await loadUiStrings("en");
  initTheme();
  initMotion();
  await setLanguage(lang);
  document.documentElement.classList.remove("is-loading");
  initLanguageButtons();
  initSkipLink();
  initStickyHeader();
  initMenu();
  initPrintButtons();
  initCopyButtons();
  initEndWorkshop();
  // Which napchat is this? Helps to compare laptop and website.
  document.getElementById("app-version").textContent =
    `napchat ${VERSION}`;
  updateExternalLinks();
  buildSky();
  buildMeadow();
  startRouter();
  initOffline();
  // When the language changes, redraw everything with words in it.
  document.addEventListener("napchat:lang", () => {
    updateExternalLinks();
    buildMeadow();
    renderRoute({ force: true, focus: false });
  });
}

main();
