/**
 * Choices in the avatar builder. Labels: UI keys "avatar.<group>.<id>".
 *
 * FURS: fur and shade colour. EYES: eye colour. NOSES: nose colour.
 * PATTERNS: drawn on the fur (avatar/drawPattern.js).
 * MOODS: faces the avatar can make (see cat/drawEyes.js).
 * BACKGROUNDS: scenes behind the cat (avatar/drawBackground.js).
 */
export const FURS = [
  { id: "cream", fur: "#fff6df", shade: "#ece2c8" },
  { id: "grey", fur: "#e4e3ea", shade: "#c9c7d3" },
  { id: "ginger", fur: "#f9cf98", shade: "#e9b06e" },
  { id: "dusk", fur: "#8f86a6", shade: "#746a8e" },
  { id: "cocoa", fur: "#b98a6a", shade: "#9a6f52" },
  { id: "pink", fur: "#f9c9dc", shade: "#eaa9c3" },
  { id: "mint", fur: "#c4ecd5", shade: "#a2d9bb" },
  { id: "sky", fur: "#c9e1fb", shade: "#a6c8ef" },
];

export const EYES = [
  { id: "dark", value: "#1e1b24" },
  { id: "green", value: "#2f7d4f" },
  { id: "blue", value: "#2c62b5" },
  { id: "amber", value: "#a8640c" },
  { id: "violet", value: "#6b3fb8" },
];

export const NOSES = [
  { id: "pink", value: "#e0869a" },
  { id: "rose", value: "#c2336f" },
  { id: "brown", value: "#7a4b32" },
  { id: "dark", value: "#2b2530" },
];

export const PATTERNS = ["none", "spots", "stripes", "socks", "patch"];

export const MOODS = ["happy", "open", "surprised", "sad", "sleep"];

export const BACKGROUNDS = ["plain", "meadow", "night", "rainbow", "sea"];
