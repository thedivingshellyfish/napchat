import { t } from "../i18n/t.js";

/**
 * Shown when no setup is loaded on this device yet.
 *
 * @returns {{title: string, html: string, bind: Function}}
 */
export function noConfig() {
  const html = `<section class="panel">
    <h1 id="page-title" tabindex="-1">${t("play.emptyTitle")}</h1>
    <p>${t("play.emptyText")}</p>
    <div class="button-row">
      <a class="button" href="#/creator">${t("play.toCreator")}</a>
      <label class="button button--ghost file-button">
        ${t("play.loadFile")}
        <input type="file" accept="application/json,.json"
          data-action="play-import" class="visually-hidden-input">
      </label>
    </div>
    <p id="page-status" class="status" role="status"></p>
  </section>`;
  return { title: t("play.emptyTitle"), html, bind: bindNoConfig };
}

/** Make the "load file" button on this page work. */
async function bindNoConfig() {
  const { bindFileLoad } = await import("./bindFileLoad.js");
  bindFileLoad();
}
