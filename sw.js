// ---------------------------------------------------------------
// Offline version (service worker).
//
// The browser keeps a copy of every napchat file. With internet, it
// always asks the network first (so updates show at once) and
// refreshes the copy. Without internet, it answers from the copy.
// Only napchat's own files are handled: chats with an AI go
// straight to the network, nothing of them is stored here.
//
// This file must sit next to index.html and has to be one file,
// so it holds a few small functions instead of one.
// Registered by js/app/initOffline.js. The list and the version
// are written by tools/build_offline.py – do not edit by hand.
// ---------------------------------------------------------------

// offline:start
const VERSION = "2902cc055db7";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/main.css",
  "assets/favicon.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "content/de/methods/build-your-bot.md",
  "content/de/methods/purr-ai.md",
  "content/de/methods/purr-bowls.md",
  "content/de/methods/rainbow-basket.md",
  "content/de/pages/about.md",
  "content/de/pages/accessibility.md",
  "content/de/pages/ai-guide.md",
  "content/de/pages/credits.md",
  "content/de/pages/local.md",
  "content/de/pages/privacy.md",
  "content/de/pages/school-network.md",
  "content/de/setups/purr-ai.json",
  "content/de/ui.md",
  "content/en/methods/build-your-bot.md",
  "content/en/methods/purr-ai.md",
  "content/en/methods/purr-bowls.md",
  "content/en/methods/rainbow-basket.md",
  "content/en/pages/about.md",
  "content/en/pages/accessibility.md",
  "content/en/pages/ai-guide.md",
  "content/en/pages/credits.md",
  "content/en/pages/local.md",
  "content/en/pages/privacy.md",
  "content/en/pages/school-network.md",
  "content/en/setups/purr-ai.json",
  "content/en/ui.md",
  "js/app/earlyStart.js",
  "js/app/initCopyButtons.js",
  "js/app/initMenu.js",
  "js/app/initOffline.js",
  "js/app/initPrintButtons.js",
  "js/app/initSkipLink.js",
  "js/app/initStickyHeader.js",
  "js/app/links.js",
  "js/app/main.js",
  "js/app/methods.js",
  "js/app/pages.js",
  "js/app/setups.js",
  "js/app/state.js",
  "js/app/updateExternalLinks.js",
  "js/avatar/avatarFile.js",
  "js/avatar/avatarParts.js",
  "js/avatar/avatarStudio.js",
  "js/avatar/bgPicker.js",
  "js/avatar/bindDrag.js",
  "js/avatar/bindStudio.js",
  "js/avatar/bindTabs.js",
  "js/avatar/bindTimer.js",
  "js/avatar/dotSwatches.js",
  "js/avatar/drawAvatar.js",
  "js/avatar/drawBackground.js",
  "js/avatar/drawPattern.js",
  "js/avatar/formatTime.js",
  "js/avatar/hasAvatar.js",
  "js/avatar/itemControls.js",
  "js/avatar/itemList.js",
  "js/avatar/itemPicker.js",
  "js/avatar/itemShapes.js",
  "js/avatar/loadAvatar.js",
  "js/avatar/makeAvatar.js",
  "js/avatar/moveItem.js",
  "js/avatar/saveAvatar.js",
  "js/avatar/studioForm.js",
  "js/avatar/studioTabs.js",
  "js/avatar/svgPoint.js",
  "js/avatar/timerBox.js",
  "js/avatar/validateAvatar.js",
  "js/cat/catBody.js",
  "js/cat/drawCat.js",
  "js/cat/drawCatLoaf.js",
  "js/cat/drawCatSit.js",
  "js/cat/drawEyes.js",
  "js/cat/drawFace.js",
  "js/cat/drawMouth.js",
  "js/chat/bindChat.js",
  "js/chat/chatMarkdown.js",
  "js/chat/chatNames.js",
  "js/chat/chatPanel.js",
  "js/chat/getApiKey.js",
  "js/chat/guessCue.js",
  "js/chat/guessMood.js",
  "js/chat/helpDialog.js",
  "js/chat/loadChat.js",
  "js/chat/moodLabel.js",
  "js/chat/renderMessage.js",
  "js/chat/saveChat.js",
  "js/chat/sendChat.js",
  "js/chat/xrayBox.js",
  "js/config/aiPresets.js",
  "js/config/backgrounds.js",
  "js/config/buildSystemPrompt.js",
  "js/config/cardColors.js",
  "js/config/cleanImage.js",
  "js/config/cleanUrl.js",
  "js/config/clearAllData.js",
  "js/config/decodeConfig.js",
  "js/config/encodeConfig.js",
  "js/config/loadConfig.js",
  "js/config/makeEmptyCard.js",
  "js/config/makeEmptyConfig.js",
  "js/config/matchPreset.js",
  "js/config/maxCards.js",
  "js/config/saveConfig.js",
  "js/config/temperaments.js",
  "js/config/validateConfig.js",
  "js/creator/applyAiPreset.js",
  "js/creator/bindApiKey.js",
  "js/creator/bindCards.js",
  "js/creator/bindCreator.js",
  "js/creator/bindQr.js",
  "js/creator/bindSteps.js",
  "js/creator/cardFieldset.js",
  "js/creator/cardTabLabel.js",
  "js/creator/cardTabs.js",
  "js/creator/creatorNav.js",
  "js/creator/creatorState.js",
  "js/creator/creatorSteps.js",
  "js/creator/exportConfig.js",
  "js/creator/fieldApiKey.js",
  "js/creator/fieldCheck.js",
  "js/creator/fieldColors.js",
  "js/creator/fieldRadios.js",
  "js/creator/fieldSelect.js",
  "js/creator/fieldSwatches.js",
  "js/creator/fieldText.js",
  "js/creator/importConfig.js",
  "js/creator/promptSnippets.js",
  "js/creator/qrDialog.js",
  "js/creator/readCreatorForm.js",
  "js/creator/sectionActions.js",
  "js/creator/sectionAi.js",
  "js/creator/sectionCards.js",
  "js/creator/sectionMethod.js",
  "js/creator/sectionRole.js",
  "js/creator/sectionSettings.js",
  "js/creator/shareLink.js",
  "js/creator/showCard.js",
  "js/creator/showStatus.js",
  "js/creator/stepPanel.js",
  "js/creator/viewCreator.js",
  "js/i18n/applyTranslations.js",
  "js/i18n/detectLanguage.js",
  "js/i18n/initLanguageButtons.js",
  "js/i18n/languages.js",
  "js/i18n/loadUiStrings.js",
  "js/i18n/parseUiStrings.js",
  "js/i18n/setLanguage.js",
  "js/i18n/t.js",
  "js/i18n/updateLanguageButtons.js",
  "js/live/flashClass.js",
  "js/live/liveActs.js",
  "js/live/liveCat.js",
  "js/live/lookAt.js",
  "js/live/lookAtElement.js",
  "js/live/makeAlive.js",
  "js/live/motionPaused.js",
  "js/live/moveButtons.js",
  "js/live/playAct.js",
  "js/live/spawnFx.js",
  "js/live/startBlinking.js",
  "js/markdown/escapeHtml.js",
  "js/markdown/isBlockStart.js",
  "js/markdown/loadMarkdown.js",
  "js/markdown/parseFrontMatter.js",
  "js/markdown/renderBlocks.js",
  "js/markdown/renderInline.js",
  "js/markdown/renderMarkdown.js",
  "js/markdown/safeUrl.js",
  "js/markdown/skipComment.js",
  "js/markdown/slugify.js",
  "js/markdown/splitRow.js",
  "js/markdown/takeFence.js",
  "js/markdown/takeHeading.js",
  "js/markdown/takeList.js",
  "js/markdown/takeParagraph.js",
  "js/markdown/takeQuote.js",
  "js/markdown/takeTable.js",
  "js/play/bindCardPage.js",
  "js/play/bindCopy.js",
  "js/play/bindFileLoad.js",
  "js/play/bindLook.js",
  "js/play/cardColor.js",
  "js/play/cardFur.js",
  "js/play/copyPanel.js",
  "js/play/lookPanel.js",
  "js/play/noConfig.js",
  "js/play/playCard.js",
  "js/play/stageStyle.js",
  "js/play/temperChip.js",
  "js/play/viewCard.js",
  "js/play/viewLoad.js",
  "js/play/viewPlay.js",
  "js/play/viewPreset.js",
  "js/report/barList.js",
  "js/report/bindReport.js",
  "js/report/chatStats.js",
  "js/report/countQuestions.js",
  "js/report/footprint.js",
  "js/report/footprintBox.js",
  "js/report/formatNumber.js",
  "js/report/loadReport.js",
  "js/report/moodRow.js",
  "js/report/printChat.js",
  "js/report/reflectionForm.js",
  "js/report/reportPanel.js",
  "js/report/saveReport.js",
  "js/report/shareBars.js",
  "js/report/topWords.js",
  "js/report/wordList.js",
  "js/report/wordsOf.js",
  "js/router/focusTarget.js",
  "js/router/parseRoute.js",
  "js/router/pickView.js",
  "js/router/renderRoute.js",
  "js/router/startRouter.js",
  "js/scene/buildMeadow.js",
  "js/scene/buildSky.js",
  "js/scene/catAction.js",
  "js/scene/catButton.js",
  "js/scene/drawBush.js",
  "js/scene/drawCloud.js",
  "js/scene/drawMeadow.js",
  "js/scene/drawTuft.js",
  "js/scene/freezeWalkers.js",
  "js/scene/guestButton.js",
  "js/scene/makeStars.js",
  "js/scene/meadowCats.js",
  "js/scene/meadowGuests.js",
  "js/scene/startJelly.js",
  "js/scene/startWandering.js",
  "js/scene/toggleMeadowGuest.js",
  "js/scene/wanderStep.js",
  "js/theme/applyMotion.js",
  "js/theme/applyTheme.js",
  "js/theme/drawThemeCats.js",
  "js/theme/initMotion.js",
  "js/theme/initTheme.js",
  "js/util/announce.js",
  "js/util/clampNumber.js",
  "js/util/cleanText.js",
  "js/util/copyText.js",
  "js/util/countWords.js",
  "js/util/downloadFile.js",
  "js/util/fetchText.js",
  "js/util/inkFor.js",
  "js/util/lanAddress.js",
  "js/util/pickFrom.js",
  "js/util/qrSvg.js",
  "js/util/randomItem.js",
  "js/util/readFileAs.js",
  "js/util/sessionGet.js",
  "js/util/sessionSet.js",
  "js/util/storageGet.js",
  "js/util/storageSet.js",
  "js/views/bindGallery.js",
  "js/views/fallbackNote.js",
  "js/views/galleryCard.js",
  "js/views/loadMethods.js",
  "js/views/metaChips.js",
  "js/views/methodCard.js",
  "js/views/methodGallery.js",
  "js/views/pathCard.js",
  "js/views/tocNav.js",
  "js/views/viewHome.js",
  "js/views/viewMethod.js",
  "js/views/viewMethods.js",
  "js/views/viewNotFound.js",
  "js/views/viewPage.js",
];
// offline:end

const CACHE = `napchat-${VERSION}`;
// Slow network (Wi-Fi without internet): use the copy after this.
const WAIT_MS = 4000;

/** Install: keep a fresh copy of all files. */
async function fillCache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })));
  await self.skipWaiting();
}

/** Activate: delete copies of older versions, take over open tabs. */
async function dropOldCaches() {
  const names = await caches.keys();
  await Promise.all(names.filter((n) => n.startsWith("napchat-") &&
    n !== CACHE).map((n) => caches.delete(n)));
  await self.clients.claim();
}

/** Network first, with a time limit; the copy is the fallback. */
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const timer = new Promise((_, no) => setTimeout(no, WAIT_MS));
    const response = await Promise.race([fetch(request), timer]);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const copy = await cache.match(request, { ignoreSearch: true }) ||
      (request.mode === "navigate" && await cache.match("./"));
    return copy || new Response("", { status: 404 });
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(fillCache());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(dropOldCaches());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  event.respondWith(networkFirst(event.request));
});
