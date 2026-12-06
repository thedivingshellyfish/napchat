// ---------------------------------------------------------------
// earlyStart: runs before the page is drawn (a classic script, not
// a module, so the browser waits for it – it is tiny).
//
// It sets the saved look at once, so there is no flash:
// - day/night (no white page before the night look),
// - paused animations,
// - the language (the menu does not show English first).
// It also starts loading the texts of that language early.
// js/app/main.js does the full start later and checks it all again.
// Same rules as js/i18n/detectLanguage.js and js/theme/initTheme.js.
// ---------------------------------------------------------------
(function earlyStart() {
  var root = document.documentElement;
  var languages = ["en", "de"];
  function saved(key) {
    try { return window.localStorage.getItem("napchat." + key); }
    catch (e) { return null; }
  }
  var dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved("theme") || (dark ? "dark" : "light");
  var less = window.matchMedia("(prefers-reduced-motion: reduce)");
  var motion = saved("motion");
  if (motion ? motion === "paused" : less.matches) {
    root.classList.add("motion-paused");
  }
  var lang = saved("lang");
  if (languages.indexOf(lang) < 0) {
    lang = (navigator.language || "").slice(0, 2).toLowerCase();
  }
  if (languages.indexOf(lang) < 0) lang = "en";
  root.lang = lang;
  // Hides words until they are in the right language (see _base.scss).
  root.classList.add("is-loading");
  // Safety: if the start fails, the words show after 3 s anyway.
  window.setTimeout(function () {
    root.classList.remove("is-loading");
  }, 3000);
  if (lang !== "en") {
    var link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = "content/" + lang + "/ui.md";
    document.head.appendChild(link);
  }
})();
