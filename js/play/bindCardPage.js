import { sessionSet } from "../util/sessionSet.js";
import { renderRoute } from "../router/renderRoute.js";
import { bindStudio } from "../avatar/bindStudio.js";
import { bindChat } from "../chat/bindChat.js";
import { bindCopy } from "./bindCopy.js";
import { bindReport } from "../report/bindReport.js";

/**
 * Make the card page work: avatar builder, chat or copy & paste,
 * evaluation, and the buttons that switch between the steps.
 *
 * @param {number} i - card position
 * @param {object} card - character card
 * @param {object} config - setup
 * @param {{user: string, bot: string}} names - who is who
 */
export function bindCardPage(i, card, config, names) {
  bindStudio(i);
  bindChat(i, card, config, names);
  bindCopy(card, config);
  bindReport(i, names);
  for (const button of document.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => goStep(i, button.dataset.step));
  }
}

/**
 * Switch the card page to "avatar", "chat" or "report" and put the
 * focus on the new step's heading.
 *
 * @param {number} i - card position
 * @param {string} step - "avatar", "chat" or "report"
 */
async function goStep(i, step) {
  sessionSet(`step.${i}`, step);
  await renderRoute({ force: true, focus: false });
  const heading = document.getElementById(
    { chat: "chat-title", report: "report-title" }[step] ||
    "studio-title");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}
