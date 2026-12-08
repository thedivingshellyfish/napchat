import { temperatureText } from "./temperatureText.js";

/**
 * Show the slider's new value in words, for eyes and screen readers.
 *
 * @param {HTMLInputElement} slider - the temperature slider
 */
export function showTemperature(slider) {
  const text = temperatureText(slider.value);
  slider.setAttribute("aria-valuetext", text);
  document.getElementById("c-ai-temp-out").textContent = text;
}
