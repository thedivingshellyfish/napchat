import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { saveConfig } from "../config/saveConfig.js";
import { loadConfig } from "../config/loadConfig.js";
import { makeEmptyConfig } from "../config/makeEmptyConfig.js";
import { makeEmptyCard } from "../config/makeEmptyCard.js";
import { MAX_CARDS } from "../config/maxCards.js";
import { cardColor } from "../play/cardColor.js";
import { readCreatorForm } from "./readCreatorForm.js";
import { cardTabLabel } from "./cardTabLabel.js";
import { showCard } from "./showCard.js";
import { creatorState } from "./creatorState.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";

/**
 * Make the card slide show work: menu buttons, back / forward,
 * "+" (adds exactly one card) and "remove this card".
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {Function} redraw - draws the creator again (after add/remove)
 */
export function bindCards(form, redraw) {
  form.addEventListener("click", async (event) => {
    const el = event.target.closest("button");
    if (!el) return;
    if (el.dataset.cardGo) openCard(form, Number(el.dataset.cardGo));
    if (el.dataset.snippet) addSnippet(el);
    if (el.dataset.example) addExample(el);
    if (el.hasAttribute("data-card-add")) await addCard(form, redraw);
    if (el.hasAttribute("data-card-copy")) await copyCard(form, redraw);
    if (el.hasAttribute("data-card-remove")) {
      await removeCard(form, redraw);
    }
  });
  form.addEventListener("input", (event) => updateTab(form, event));
  // The preview shows what the AI reads, built from the form now.
  form.addEventListener("toggle", (event) => {
    const box = event.target;
    if (!box.open || !box.dataset?.preview) return;
    const config = readCreatorForm(form, loadConfig() || makeEmptyConfig());
    box.querySelector("pre").textContent = buildSystemPrompt(
      config.cards[Number(box.dataset.preview)], config);
  }, true);
}

/**
 * Add a building block to the bot instruction: on a new line at the
 * end, unless the sentence is there already. Saves like typing.
 *
 * @param {HTMLButtonElement} button - the building block button
 */
function addSnippet(button) {
  const area = document.getElementById(button.dataset.for);
  const text = t(`creator.snippetText.${button.dataset.snippet}`);
  if (!area || area.value.includes(text)) {
    announce(t("creator.snippetThere"));
    return;
  }
  area.value = `${area.value.trimEnd()}${area.value.trim() ? "\n" : ""}` +
    text;
  area.dispatchEvent(new Event("input", { bubbles: true }));
  announce(t("creator.snippetAdded", { text }));
}

/**
 * Put an example instruction into the field: alone if the field is
 * empty, else after a blank line at the end. Saves like typing.
 *
 * @param {HTMLButtonElement} button - the "insert example" button
 */
function addExample(button) {
  const area = document.getElementById(button.dataset.for);
  const id = button.dataset.example;
  const text = t(`creator.example.${id}.text`);
  if (!area || area.value.includes(text)) {
    announce(t("creator.exampleThere"));
    return;
  }
  const before = area.value.trimEnd();
  area.value = before ? `${before}\n\n${text}` : text;
  area.dispatchEvent(new Event("input", { bubbles: true }));
  area.focus();
  announce(t("creator.exampleAdded",
    { name: t(`creator.example.${id}.name`) }));
}

/**
 * Copy the open card (all texts), put the copy right after it and
 * open it – handy for versions A / B / C of one bot.
 */
async function copyCard(form, redraw) {
  const config = readCreatorForm(form, loadConfig() || makeEmptyConfig());
  if (config.cards.length >= MAX_CARDS) return;
  const i = creatorState.card;
  const copy = { ...config.cards[i],
    name: t("creator.copyName", { name: config.cards[i].name }) };
  config.cards.splice(i + 1, 0, copy);
  saveConfig(config);
  creatorState.card = i + 1;
  await redraw();
  document.getElementById(`c-card${i + 1}-name`)?.focus();
  announce(t("creator.cardCopied", { n: String(i + 2) }));
}

/**
 * Open a card and tell screen readers which one.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {number} i - card to open
 */
function openCard(form, i) {
  showCard(form, i);
  // A back/forward button that just became disabled loses the focus:
  // hand it to the menu button of the open card.
  if (document.activeElement?.disabled) {
    form.querySelector(`[data-card-go="${creatorState.card}"]`)?.focus();
  }
  announce(t("creator.cardOf", { n: String(creatorState.card + 1),
    total: String(form.querySelectorAll(".card-fieldset").length) }));
}

/**
 * Add one empty card at the end, open it and put the focus on its name.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {Function} redraw - draws the creator again
 */
async function addCard(form, redraw) {
  const config = readCreatorForm(form, loadConfig() || makeEmptyConfig());
  if (config.cards.length >= MAX_CARDS) return;
  config.cards.push(makeEmptyCard(config.cards.length));
  saveConfig(config);
  creatorState.card = config.cards.length - 1;
  await redraw();
  const n = String(creatorState.card + 1);
  document.getElementById(`c-card${creatorState.card}-name`)?.focus();
  announce(t("creator.cardAdded", { n }));
}

/**
 * Remove the open card (after asking), then open the one before it.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {Function} redraw - draws the creator again
 */
async function removeCard(form, redraw) {
  const i = creatorState.card;
  const n = String(i + 1);
  if (!window.confirm(t("creator.confirmRemove", { n }))) return;
  const config = readCreatorForm(form, loadConfig() || makeEmptyConfig());
  config.cards.splice(i, 1);
  saveConfig(config);
  creatorState.card = Math.max(0, i - 1);
  await redraw();
  document.querySelector(`[data-card-go="${creatorState.card}"]`)
    ?.focus();
  announce(t("creator.cardRemoved", { n }));
}

/**
 * Keep the menu button in step with the card's name and colour.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {Event} event - input event
 */
function updateTab(form, event) {
  const match = event.target.name?.match(/^c-card(\d+)-(name|color)$/);
  if (!match) return;
  const i = Number(match[1]);
  const tab = form.querySelector(`[data-card-go="${i}"]`);
  if (!tab) return;
  if (match[2] === "color") {
    tab.style.setProperty("--swatch", cardColor(event.target.value));
  } else {
    tab.innerHTML = cardTabLabel({ name: event.target.value }, i);
  }
}
