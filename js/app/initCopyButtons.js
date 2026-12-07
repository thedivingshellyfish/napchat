import { copyText } from "../util/copyText.js";
import { announce } from "../util/announce.js";
import { t } from "../i18n/t.js";

/**
 * Make every "Copy" button next to a code block copy that block
 * (e.g. the address http://localhost:8000 or a bot instruction).
 *
 * Uses one listener on the page, so buttons drawn later work too.
 * The button says "Copied" for a moment; screen readers hear it.
 */
export function initCopyButtons() {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="copy-code"]');
    const code = button?.closest(".code-box")?.querySelector("code");
    if (!code) return;
    const ok = await copyText(code.textContent);
    const text = t(ok ? "code.copied" : "code.copyFailed");
    announce(text);
    button.textContent = text;
    window.setTimeout(() => {
      button.textContent = t("code.copy");
    }, 2000);
  });
}
