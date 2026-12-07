import { t } from "../i18n/t.js";
import { loadMethods } from "./loadMethods.js";
import { methodGallery } from "./methodGallery.js";
import { bindGallery } from "./bindGallery.js";
import { pathCard } from "./pathCard.js";

/** The four steps of a napchat workshop, shown on the start page. */
const STEPS = ["create", "share", "play", "reflect"];

/**
 * The start page – short on purpose, so nobody is overwhelmed:
 * 1. welcome and three ways to start (plan, try now, build),
 * 2. a gallery of method cards to swipe through (details are on
 *    the method pages and on "Methods"),
 * 3. a workshop in four short steps,
 * 4. one line about privacy.
 *
 * @returns {Promise<{title: string, html: string, bind: Function}>}
 */
export async function viewHome() {
  const methods = await loadMethods();
  const gallery = methods.length ? methodGallery(methods)
    : `<p class="note" role="status">${t("home.methodsFailed")}</p>`;
  const paths = pathCard("methods", "#/methods", "📖")
    + pathCard("try", "#/preset/purr-bowls", "🐾")
    + pathCard("creator", "#/creator", "✏️");
  const steps = STEPS.map((s, i) => `<li>
      <span class="step-nr" aria-hidden="true">${i + 1}</span>
      <span><strong>${t(`home.step.${s}.title`)}</strong>
      ${t(`home.step.${s}.text`)}</span></li>`).join("");
  const html = `
    <section class="hero" aria-labelledby="page-title">
      <h1 id="page-title" tabindex="-1">${t("home.title")}</h1>
      <p class="lead">${t("home.lead")}</p>
      <h2 id="paths-title" class="paths-title">${t("home.pathsTitle")}</h2>
      <ul class="paths" aria-labelledby="paths-title">${paths}</ul>
    </section>
    ${gallery}
    <section class="flow-section" aria-labelledby="steps-title">
      <h2 id="steps-title">${t("home.stepsTitle")}</h2>
      <ol class="flow">${steps}</ol>
    </section>
    <p class="promise-line"><span aria-hidden="true">🔒</span>
      ${t("home.promise")}
      <a href="#/page/privacy">${t("home.promiseMore")}</a></p>`;
  return { title: t("home.docTitle"), html, bind: bindGallery };
}
