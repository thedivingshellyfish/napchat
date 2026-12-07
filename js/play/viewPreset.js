import { t } from "../i18n/t.js";
import { state } from "../app/state.js";
import { SETUPS, SETUP_ALIASES } from "../app/setups.js";
import { escapeHtml } from "../markdown/escapeHtml.js";
import { fetchText } from "../util/fetchText.js";
import { validateConfig } from "../config/validateConfig.js";
import { loadConfig } from "../config/loadConfig.js";
import { saveConfig } from "../config/saveConfig.js";
import { viewNotFound } from "../views/viewNotFound.js";

/**
 * Offer a ready-made setup (e.g. for "The Purr AI"). Nothing is
 * replaced without asking: the page says what happens and waits for
 * a click (WCAG 3.3.4). After loading, the creator opens, so the
 * facilitator can choose the AI and adjust everything.
 *
 * Old names (SETUP_ALIASES) lead to the setup's current name.
 *
 * @param {string} name - setup id from SETUPS (or an old name)
 * @returns {Promise<{title: string, html: string, bind?: Function}>}
 */
export async function viewPreset(name) {
  const id = SETUP_ALIASES[name] || name;
  if (!SETUPS.includes(id)) return viewNotFound();
  const text = await fetchText(`content/${state.lang}/setups/${id}.json`)
    ?? await fetchText(`content/en/setups/${id}.json`);
  let config = null;
  try {
    config = validateConfig(JSON.parse(text));
  } catch {
    return viewNotFound();
  }
  const warn = loadConfig() ? `<p class="note">${t("preset.replace")}</p>`
    : "";
  const cards = config.cards.map((c) => `<li>${escapeHtml(c.name)}</li>`)
    .join("");
  const html = `<section class="panel">
    <h1 id="page-title" tabindex="-1">${escapeHtml(config.title)}</h1>
    <p>${t("preset.text")}</p><ul>${cards}</ul>${warn}
    <div class="button-row">
      <button type="button" class="button" id="preset-load">
        ${t("preset.load")}</button>
      <a class="button button--ghost" href="#/methods">${t("preset.cancel")}
      </a></div></section>`;
  const bind = () => {
    document.getElementById("preset-load").addEventListener("click", () => {
      saveConfig(config);
      window.location.hash = "#/creator";
    });
  };
  return { title: config.title, html, bind };
}
