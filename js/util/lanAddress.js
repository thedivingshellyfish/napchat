import { fetchText } from "./fetchText.js";

/** Names that only mean "this computer". */
const LOCAL = ["localhost", "127.0.0.1", "[::1]"];

let asked = null;

/**
 * The address tablets in the same Wi-Fi use, e.g.
 * "http://192.168.0.23:8000" – or "" if napchat does not run locally.
 *
 * When napchat runs on the laptop (tools/serve.py) and is opened as
 * http://localhost:8000, a link with "localhost" would point each
 * tablet to itself. serve.py knows the laptop's Wi-Fi address and
 * gives it in lan.json (same computer, nothing goes out). On GitHub
 * Pages nothing is asked.
 *
 * @returns {Promise<string>} address without a slash at the end, or ""
 */
export function lanAddress() {
  if (!LOCAL.includes(window.location.hostname)) {
    return Promise.resolve("");
  }
  asked ??= fetchText("lan.json").then((text) => {
    try {
      const address = JSON.parse(text || "{}").address;
      return /^http:\/\/[\d.]+:\d+$/.test(address) ? address : "";
    } catch {
      return "";
    }
  });
  return asked;
}
