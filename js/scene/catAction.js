import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { randomItem } from "../util/randomItem.js";
import { drawCat } from "../cat/drawCat.js";

/** Little tricks the cats know during the day. */
const DAY_ACTIONS = ["jump", "spin", "meow", "wiggle", "wave"];

/**
 * Let a meadow cat do a little trick when someone clicks it.
 *
 * Day cats jump, spin, meow, wiggle or wave. Night cats blink once,
 * say "mrrp?" and fall asleep again. Screen readers hear what happens.
 *
 * @param {HTMLButtonElement} button - the clicked cat button
 * @param {boolean} [quiet] - no screen reader message (when the
 *   decorative jellyfish starts the trick, see startJelly)
 */
export function catAction(button, quiet = false) {
  if (button.classList.contains("is-busy")) return;
  const night = button.dataset.night === "true";
  const action = night ? "blink" : randomItem(DAY_ACTIONS);
  const body = button.querySelector(".cat-body");
  const before = body.innerHTML;
  // Guests are the groups' own drawings: they keep their look.
  const swap = (action === "wave" || action === "blink") &&
    !button.dataset.guest;
  if (swap) {
    const pose = action === "wave" ? "wave" : "sit";
    body.innerHTML = drawCat({ pose, mood: "open" });
  }
  // The speech bubble is drawn by CSS from data-say, so its short
  // text is no part of the button's name (WCAG 2.5.3 Label in Name).
  button.dataset.say = t(`cat.say.${action}`);
  button.classList.add("is-busy", `act-${action}`);
  if (!quiet) {
    announce(t("cat.did", {
      name: button.dataset.cat, action: t(`cat.act.${action}`),
    }));
  }
  window.setTimeout(() => {
    button.classList.remove("is-busy", `act-${action}`);
    delete button.dataset.say;
    if (swap) body.innerHTML = before;
  }, 1600);
}
