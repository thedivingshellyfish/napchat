import { t } from "../i18n/t.js";
import { METHODS } from "../app/methods.js";
import { loadMarkdown } from "../markdown/loadMarkdown.js";
import { methodCard } from "./methodCard.js";
import { pathCard } from "./pathCard.js";

/** The four steps of a napchat workshop, shown on the start page. */
const STEPS = ["create", "share", "play", "reflect"];

/**
 * The start page, in the order people need it:
 * 1. welcome and three ways to start (plan, try now, build),
 * 2. the ready-made methods,
 * 3. how a workshop works,
 * 4. the privacy note.
 *
 * @returns {Promise<{title: string, html: string}>}
 */
export async function viewHome() {
  const files = await Promise.all(
    METHODS.map((id) => loadMarkdown(`methods/${id}`)));
  const cards = METHODS.map((id, i) =>
    files[i] ? methodCard(id, files[i].meta) : "").join("");
  // If no method could be loaded, say so instead of an empty list.
  const list = cards
    ? `<ul class="cards">${cards}</ul>`
    : `<p class="note" role="status">${t("home.methodsFailed")}</p>`;
  const paths = pathCard("methods", "#/methods", "📖")
    + pathCard("try", "#/preset/purr-ai", "🐾")
    + pathCard("creator", "#/creator", "✏️");
  const steps = STEPS.map((s, i) => `<li class="step">
      <span class="step-nr" aria-hidden="true">${i + 1}</span>
      <h3>${t(`home.step.${s}.title`)}</h3>
      <p>${t(`home.step.${s}.text`)}</p></li>`).join("");
  const promises = ["local", "noTracking", "export", "open"]
    .map((p) => `<li>${t(`home.promise.${p}`)}</li>`).join("");
  const html = `
    <section class="hero" aria-labelledby="page-title">
      <h1 id="page-title" tabindex="-1">${t("home.title")}</h1>
      <p class="lead">${t("home.lead")}</p>
      <h2 id="paths-title" class="paths-title">${t("home.pathsTitle")}</h2>
      <ul class="paths" aria-labelledby="paths-title">${paths}</ul>
    </section>
    <section id="methods" aria-labelledby="methods-title">
      <h2 id="methods-title" tabindex="-1">${t("home.methodsTitle")}</h2>
      <p>${t("home.methodsLead")}</p>
      ${list}
    </section>
    <section aria-labelledby="steps-title">
      <h2 id="steps-title">${t("home.stepsTitle")}</h2>
      <ol class="steps">${steps}</ol>
    </section>
    <section class="promise" aria-labelledby="promise-title">
      <h2 id="promise-title">${t("home.promiseTitle")}</h2>
      <ul class="promise-list">${promises}</ul>
      <p><a href="#/page/privacy">${t("home.promiseMore")}</a></p>
    </section>`;
  return { title: t("home.docTitle"), html };
}
