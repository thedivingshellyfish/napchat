import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { ITEMS } from "./itemShapes.js";
import { drawAvatar } from "./drawAvatar.js";
import { itemList } from "./itemList.js";
import { itemControls } from "./itemControls.js";
import { loadAvatar } from "./loadAvatar.js";
import { saveAvatar } from "./saveAvatar.js";
import { validateAvatar } from "./validateAvatar.js";
import { moveItem } from "./moveItem.js";
import { bindDrag } from "./bindDrag.js";
import { bindTimer } from "./bindTimer.js";
import { bindTabs } from "./bindTabs.js";
import { makeAlive } from "../live/makeAlive.js";

/** Keys for the chosen extra → action. */
const KEYS = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up",
  ArrowDown: "down", "+": "bigger", "-": "smaller", Delete: "remove",
  Backspace: "remove" };

/**
 * Make the avatar builder of card i work. Every change is saved
 * (only in this tab) and drawn at once.
 *
 * @param {number} i - card position
 */
export function bindStudio(i) {
  const stage = document.getElementById("studio-stage");
  if (!stage) return;
  const area = document.getElementById("item-area");
  const art = stage.querySelector(".studio-art");
  const pet = document.getElementById("studio-pet");
  let avatar = loadAvatar(i);
  let selected = -1;
  const draw = (mood) => {
    art.innerHTML = drawAvatar(avatar, { selected, id: "studio", mood });
  };
  const cat = makeAlive(stage, { draw, pet, name: t("live.yourCat"),
    mood: () => avatar.mood,
    onLie: (down) => document.querySelector('[data-move="lie"]')
      ?.setAttribute("aria-pressed", String(down)) });
  const list = (focus) => {
    // The move buttons only show while an extra is chosen.
    area.innerHTML = itemList(avatar.items, selected) +
      (selected >= 0 ? itemControls(true) : "");
    if (focus) area.querySelector(`[data-pick-item="${selected}"]`)?.focus();
  };
  const save = () => {
    avatar = validateAvatar(avatar, i);
    saveAvatar(i, avatar);
  };
  const act = (action, step) => {
    if (selected < 0) return;
    const name = t("avatar.item." + avatar.items[selected].id);
    if (action === "remove") {
      avatar.items.splice(selected, 1);
      selected = Math.min(selected, avatar.items.length - 1);
      announce(t("avatar.removed", { item: name }));
    } else {
      moveItem(avatar.items[selected], action, step);
    }
    save();
    draw();
    list(true);
  };
  document.getElementById("studio-form").addEventListener("change",
    (event) => {
      const key = event.target.name.replace("av-", "");
      avatar[key] = event.target.value;
      save();
      // Colour dots: the legend names the chosen colour.
      const now = event.target.closest(".dots")?.querySelector(
        ".dot-current");
      if (now) {
        now.textContent = event.target.closest(".dot").textContent.trim()
          .replace("✓", "").trim();
      }
      if (key === "bg") draw();
      // The cat shows the new look or face with a little move.
      cat.react(avatar.mood);
    });
  // Try out the moves: jump, wave, step, groom, yawn, wag, lie, sleep.
  document.querySelector(".move-buttons").addEventListener("click",
    (event) => {
      const button = event.target.closest("[data-move]");
      if (!button) return;
      const move = button.dataset.move;
      const lying = stage.classList.contains("is-lying");
      if (move === "lie") cat.lie(!lying);
      else if (move === "sleep") cat.sleep();
      else cat.act(move);
      const did = move === "lie" && lying ? "up" : move;
      announce(t(`live.did.${did}`, { name: t("live.yourCat") }));
    });
  // A click on the cat itself (not on an extra) pets it, too.
  stage.addEventListener("click", (event) => {
    if (event.target.closest(".av-item, .studio-pet")) return;
    pet.click();
  });
  document.querySelector(".item-picker").addEventListener("click",
    (event) => {
      const id = event.target.closest("[data-add-item]")?.dataset.addItem;
      if (!id || avatar.items.length >= 30) return;
      const shape = ITEMS.find((s) => s.id === id);
      avatar.items.push({ id, x: shape.x, y: shape.y, size: 1 });
      selected = avatar.items.length - 1;
      save();
      draw();
      list(false);
      announce(t("avatar.added", { item: t("avatar.item." + id) }));
    });
  area.addEventListener("click", (event) => {
    const pick = event.target.closest("[data-pick-item]");
    if (pick) {
      selected = Number(pick.dataset.pickItem);
      draw();
      list(true);
    }
    const ctl = event.target.closest("[data-item-ctl]");
    if (ctl) act(ctl.dataset.itemCtl);
  });
  area.addEventListener("keydown", (event) => {
    const pick = event.target.closest("[data-pick-item]");
    const action = KEYS[event.key];
    if (!pick || !action) return;
    event.preventDefault();
    selected = Number(pick.dataset.pickItem);
    act(action, event.shiftKey ? 12 : 4);
  });
  bindDrag(stage, () => avatar, (k) => {
    selected = k;
    draw();
    list(false);
  }, () => {
    save();
    list(false);
  });
  bindTimer();
  bindTabs(document.querySelector(".studio-tabs"));
}

