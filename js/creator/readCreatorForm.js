import { validateConfig } from "../config/validateConfig.js";
import { METHODS } from "../app/methods.js";

/**
 * Read all creator fields into a config.
 *
 * The look (background, image) is not in this form; it is taken over
 * from the current config. The result is validated.
 *
 * @param {HTMLFormElement} form - the creator form
 * @param {object} current - current config (for the look)
 * @returns {object} validated config
 */
export function readCreatorForm(form, current) {
  const data = new FormData(form);
  const get = (name) => String(data.get(name) ?? "");
  return validateConfig({
    title: get("c-title"),
    // No method select: keep the method of the setup (e.g. from a
    // ready-made setup), else the first one.
    method: current.method || METHODS[0],
    role: { name: get("c-role-name"), text: get("c-role-text") },
    cards: cardNumbers(form).map((i) => ({
      name: get(`c-card${i}-name`),
      description: get(`c-card${i}-desc`),
      color: get(`c-card${i}-color`),
      temper: get(`c-card${i}-temper`),
      prompt: get(`c-card${i}-prompt`),
    })),
    settings: {
      timer: data.has("c-timer"),
      minutes: get("c-minutes"),
      evaluation: data.has("c-evaluation"),
      groupName: data.has("c-groupname"),
      support: get("c-support"),
      plain: data.has("c-plain"),
    },
    ai: {
      preset: get("c-ai-preset"),
      baseUrl: get("c-ai-url"),
      model: get("c-ai-model"),
      temperature: get("c-ai-temp"),
    },
    look: current.look,
  });
}

/**
 * Positions of all card forms in the creator, e.g. [0, 1, 2].
 *
 * @param {HTMLFormElement} form - the creator form
 * @returns {number[]}
 */
function cardNumbers(form) {
  return [...form.querySelectorAll(".card-fieldset")].map((_, i) => i);
}
