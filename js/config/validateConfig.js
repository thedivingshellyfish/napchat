import { makeEmptyCard } from "./makeEmptyCard.js";
import { MAX_CARDS } from "./maxCards.js";
import { CARD_COLORS } from "./cardColors.js";
import { BACKGROUNDS } from "./backgrounds.js";
import { AI_PRESETS } from "./aiPresets.js";
import { TEMPERAMENTS } from "./temperaments.js";
import { cleanText } from "../util/cleanText.js";
import { pickFrom } from "../util/pickFrom.js";
import { clampNumber } from "../util/clampNumber.js";
import { cleanImage } from "./cleanImage.js";
import { cleanUrl } from "./cleanUrl.js";

/**
 * Turn anything (an imported file, a link, old saved data) into a
 * valid config. Unknown fields are dropped, texts are cut to a safe
 * length, choices must come from the allowed lists.
 * So nothing from outside can break napchat or sneak in code.
 *
 * @param {*} input - parsed JSON or anything else
 * @returns {object} a clean config (empty config if input is useless)
 */
export function validateConfig(input) {
  const raw = input && typeof input === "object" ? input : {};
  const role = raw.role || {};
  const set = raw.settings || {};
  const ai = raw.ai || {};
  const look = raw.look || {};
  const colors = CARD_COLORS.map((c) => c.id);
  const list = Array.isArray(raw.cards) ? raw.cards : [];
  // 1 to MAX_CARDS cards; anything that is not an object counts as empty
  const cards = list.length ? list.slice(0, MAX_CARDS) : [{}];
  return {
    napchat: 1,
    title: cleanText(raw.title, 120),
    method: cleanText(raw.method, 40) || "custom",
    role: { name: cleanText(role.name, 40), text: cleanText(role.text,
      4000) },
    cards: cards.map((item, i) => {
      const card = item && typeof item === "object" ? item : {};
      const empty = makeEmptyCard(i);
      return {
        name: cleanText(card.name, 40),
        description: cleanText(card.description, 400),
        prompt: cleanText(card.prompt, 6000),
        color: pickFrom(card.color, colors, empty.color),
        temper: pickFrom(card.temper, TEMPERAMENTS.map((x) => x.id),
          "none"),
      };
    }),
    settings: {
      timer: set.timer === true,
      minutes: Math.round(clampNumber(set.minutes, 1, 30, 5)),
      evaluation: set.evaluation !== false,
      groupName: set.groupName === true,
      support: cleanText(set.support, 1000),
      // Plain language for the bots' answers: on unless switched off.
      plain: set.plain !== false,
    },
    ai: {
      preset: pickFrom(ai.preset, AI_PRESETS.map((p) => p.id), "copy"),
      baseUrl: cleanUrl(ai.baseUrl),
      model: cleanText(ai.model, 80),
      // 0 = always alike, 1.5 = wild; one decimal (see fieldTemperature)
      temperature: Math.round(clampNumber(ai.temperature, 0, 1.5, 0.7)
        * 10) / 10,
    },
    look: {
      background: pickFrom(look.background, BACKGROUNDS, "meadow"),
      image: cleanImage(look.image),
    },
  };
}
