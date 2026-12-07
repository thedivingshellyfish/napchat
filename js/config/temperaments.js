/**
 * Temperaments for character cards ("feeling slider" in the creator).
 *
 * A temperament shapes two things:
 * - the bot: one sentence is added to its instruction
 *   (UI key "temper.prompt.<id>", see buildSystemPrompt),
 * - the avatar cat in the chat: which moves it makes by itself
 *   (`acts`, see js/live/liveActs.js) and how often (`pace`:
 *   smaller = more often).
 * Names: UI keys "temper.<id>". "none" adds nothing.
 */
export const TEMPERAMENTS = [
  { id: "none", icon: "⚪", acts: [], pace: 1 },
  { id: "cheerful", icon: "😄", acts: ["jump", "wave", "wag"],
    pace: 0.6 },
  { id: "curious", icon: "🤔", acts: ["tilt", "step", "tilt"],
    pace: 0.8 },
  { id: "calm", icon: "😌", acts: ["groom", "yawn", "wag"], pace: 1.5 },
  { id: "shy", icon: "🙈", acts: ["groom", "tilt"], pace: 1.3 },
  { id: "sceptical", icon: "🧐", acts: ["tilt", "wag"], pace: 1.1 },
];
