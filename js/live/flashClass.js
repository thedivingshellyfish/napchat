/** Remembers the running timers, one per box and class. */
const timers = new WeakMap();

/**
 * Put a CSS class on an element for a short time, e.g. a hop.
 * Pressing again restarts it instead of stacking timers.
 *
 * @param {HTMLElement} el - element
 * @param {string} name - class name
 * @param {number} ms - how long, in milliseconds
 */
export function flashClass(el, name, ms) {
  const own = timers.get(el) || {};
  window.clearTimeout(own[name]);
  el.classList.remove(name);
  // Read the layout once, so the CSS animation starts again.
  void el.offsetWidth;
  el.classList.add(name);
  own[name] = window.setTimeout(() => el.classList.remove(name), ms);
  timers.set(el, own);
}
