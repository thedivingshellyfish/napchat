/**
 * Let little signs float up from a live cat: hearts when petted,
 * "Zzz" when asleep, "…" while thinking. Pure decoration
 * (aria-hidden layer); what happens is also said in words elsewhere.
 *
 * @param {HTMLElement} box - the .live-cat box
 * @param {string} sign - text to show, e.g. "♥"
 * @param {number} [count=1] - how many
 */
export function spawnFx(box, sign, count = 1) {
  let layer = box.querySelector(".live-cat-fx");
  if (!layer) {
    layer = document.createElement("span");
    layer.className = "live-cat-fx";
    layer.setAttribute("aria-hidden", "true");
    box.append(layer);
  }
  for (let k = 0; k < count; k += 1) {
    const fx = document.createElement("span");
    fx.className = "live-fx";
    fx.textContent = sign;
    fx.style.setProperty("--fx-x", `${20 + Math.random() * 60}%`);
    fx.style.setProperty("--fx-delay", `${k * 0.15}s`);
    layer.append(fx);
    window.setTimeout(() => fx.remove(), 1800 + k * 150);
  }
}
