import { sessionGet } from "../util/sessionGet.js";
import { cleanText } from "../util/cleanText.js";

/** Number of statements in the reflection checklist (ui.md). */
export const CHECKS = 5;

/**
 * The group's own notes on the evaluation of card i: group name,
 * ticked statements, free text. Only in this browser tab.
 *
 * @param {number} i - card position
 * @returns {{group: string, checks: boolean[], notes: string,
 *   withChat: boolean}}
 */
export function loadReport(i) {
  let raw = {};
  try {
    raw = JSON.parse(sessionGet(`report.${i}`) || "{}") || {};
  } catch {
    raw = {};
  }
  const checks = Array.isArray(raw.checks) ? raw.checks : [];
  return {
    group: cleanText(raw.group, 60),
    checks: Array.from({ length: CHECKS }, (_, k) => checks[k] === true),
    notes: cleanText(raw.notes, 2000),
    withChat: raw.withChat !== false,
  };
}
