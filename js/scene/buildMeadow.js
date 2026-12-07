import { MEADOW_CATS } from "./meadowCats.js";
import { catButton } from "./catButton.js";
import { catAction } from "./catAction.js";
import { drawMeadow } from "./drawMeadow.js";
import { startWandering } from "./startWandering.js";
import { startJelly } from "./startJelly.js";
import { meadowGuests } from "./meadowGuests.js";
import { guestButton } from "./guestButton.js";
import { loadConfig } from "../config/loadConfig.js";
import { t } from "../i18n/t.js";

/** Sleepy "zzz" next to each night cat (decoration only). */
const ZZZ = '<span class="cat-zzz" aria-hidden="true">z<i>z</i><b>z</b>' +
  "</span>";

/**
 * Fill the meadow in the footer with cats.
 *
 * Day: the cats wander around at random (startWandering).
 * Night: they sleep and cuddle.
 * The jellyfish swims above them and plays with them (startJelly).
 * Groups can send their own avatar cat here after the chat
 * (meadowGuests): it walks and sleeps with the others.
 * Both sets exist; CSS shows the one that fits the theme, so hidden
 * cats cannot be reached by keyboard either.
 * Call again after a language change (cat names in labels).
 */
export function buildMeadow() {
  const meadow = document.getElementById("meadow-cats");
  if (!meadow) return;
  const hills = document.getElementById("meadow-hills");
  if (hills && !hills.firstChild) hills.innerHTML = drawMeadow();
  const day = MEADOW_CATS.map((cat) =>
    `<div class="walker day-only" style="left:${2 + cat.start * 0.84}%">` +
    `${catButton(cat, false)}</div>`).join("");
  const night = MEADOW_CATS.map((cat) =>
    `<div class="sleeper night-only" style="left:${cat.night.left}%">` +
    `${catButton(cat, true)}${ZZZ}</div>`).join("");
  // The groups' own cats join in.
  const cards = loadConfig()?.cards || [];
  const guests = meadowGuests().filter((i) => cards[i]);
  const name = (i) => cards[i].name ||
    t("play.cardN", { n: String(i + 1) });
  const guestDay = guests.map((i, k) =>
    `<div class="walker day-only" style="left:${10 + k * 17 % 80}%">` +
    `${guestButton(i, name(i), false)}</div>`).join("");
  const guestNight = guests.map((i, k) =>
    `<div class="sleeper night-only" style="left:${20 + k * 13 % 70}%">` +
    `${guestButton(i, name(i), true)}${ZZZ}</div>`).join("");
  const heart = '<span class="cuddle-heart night-only" ' +
    'aria-hidden="true">♥</span>';
  meadow.innerHTML = day + night + guestDay + guestNight + heart;
  for (const button of meadow.querySelectorAll(".cat-btn")) {
    button.addEventListener("click", () => catAction(button));
  }
  startWandering();
  startJelly();
}
