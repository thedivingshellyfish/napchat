import { sessionSet } from "../util/sessionSet.js";

/**
 * Keep the group's notes on the evaluation (only in this tab).
 *
 * @param {number} i - card position
 * @param {object} report - from loadReport, changed
 */
export function saveReport(i, report) {
  sessionSet(`report.${i}`, JSON.stringify(report));
}
