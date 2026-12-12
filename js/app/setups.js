/**
 * Ready-made setups that a method can load with one click
 * (address #/preset/<id>). Each id is a file
 * content/<lang>/setups/<id>.json – the same format as an exported
 * setup. To add one: write the files (en + de) and add the id here.
 * Name a setup like the method it belongs to: the method's card on
 * the start page then offers it ("Load the ready-made setup").
 */
export const SETUPS = [
  "purr-bowls",
  "who-fed-the-cat",
];

/**
 * Old setup names that still work, so links and QR codes that were
 * already shared keep leading to the right setup.
 * "purr-ai" was the first name of the "Three Bowls" setup.
 */
export const SETUP_ALIASES = {
  "purr-ai": "purr-bowls",
};
