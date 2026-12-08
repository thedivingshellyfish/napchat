import { t } from "../i18n/t.js";
import { clearAllData } from "../config/clearAllData.js";
import { renderRoute } from "../router/renderRoute.js";
import { showStatus } from "../creator/showStatus.js";

/**
 * Make every button with data-action="end-workshop" work: after one
 * question, delete everything napchat saved on this device – setup,
 * chats, avatars, evaluations, API key, settings – and go to the
 * start page, ready for the next group.
 *
 * Uses one listener on the page, so buttons drawn later work too.
 */
export function initEndWorkshop() {
  document.addEventListener("click", async (event) => {
    if (!event.target.closest('[data-action="end-workshop"]')) return;
    if (!window.confirm(t("end.confirm"))) return;
    clearAllData();
    if (window.location.hash !== "#/") {
      window.history.replaceState(null, "", "#/");
    }
    await renderRoute({ force: true });
    showStatus(t("end.done"));
  });
}
