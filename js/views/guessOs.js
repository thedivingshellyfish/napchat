/**
 * Which system does the reader use? For the guide tabs, so Windows
 * people see the Windows steps first. Only read here in the browser,
 * never sent anywhere.
 *
 * @returns {"windows"|"mac"|"linux"|""} system, "" if unknown
 *   (e.g. a tablet: then the first tab shows)
 */
export function guessOs() {
  const name = `${navigator.userAgentData?.platform || ""} ${
    navigator.platform || ""} ${navigator.userAgent || ""}`;
  if (/android|iphone|ipad|cros/i.test(name)) return "";
  if (/win/i.test(name)) return "windows";
  if (/mac/i.test(name)) return "mac";
  if (/linux|x11/i.test(name)) return "linux";
  return "";
}
