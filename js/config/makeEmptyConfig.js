import { makeEmptyCard } from "./makeEmptyCard.js";

/**
 * A fresh, empty workshop setup, with one empty character card.
 *
 * This is the shape of every napchat config (version 1). Exported
 * files and links contain exactly these fields – never an API key.
 *
 * @returns {object} config
 */
export function makeEmptyConfig() {
  return {
    napchat: 1,
    title: "",
    method: "custom",
    role: { name: "Taari", text: "" },
    cards: [makeEmptyCard(0)],
    settings: {
      timer: false, minutes: 5, evaluation: true, groupName: false,
      support: "", plain: true,
    },
    ai: { preset: "copy", baseUrl: "", model: "", temperature: 0.7 },
    look: { background: "meadow", image: "" },
  };
}
