// ESLint for napchat: the recommended rules for plain browser
// JavaScript (ES modules), the tests and the service worker.
// Run: npx eslint@9 .   (in the checks on GitHub, too)
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["design/**", "docs/**", "node_modules/**"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "module",
      globals: globals.browser,
    },
  },
  {
    files: ["sw.js"],
    languageOptions: { globals: globals.serviceworker },
  },
  {
    files: ["tests/**/*.cjs"],
    languageOptions: { sourceType: "commonjs",
      globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ["tests/**/*.mjs", "eslint.config.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      "no-unused-vars": ["error", { args: "after-used",
        caughtErrors: "none" }],
    },
  },
];
