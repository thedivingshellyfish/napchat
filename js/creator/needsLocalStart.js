/**
 * Should the creator suggest starting napchat on the laptop?
 *
 * Yes for local AIs (Ollama, LM Studio, napchat proxy) while napchat
 * itself comes from an https website (e.g. GitHub Pages): browsers
 * block an https page from talking to a plain-http address in the
 * Wi-Fi ("mixed content"). When napchat already runs locally (http),
 * nothing needs to change.
 *
 * @param {object} preset - entry of AI_PRESETS
 * @returns {boolean} true if the hint should show
 */
export function needsLocalStart(preset) {
  return preset?.mode === "local" &&
    window.location.protocol === "https:";
}
