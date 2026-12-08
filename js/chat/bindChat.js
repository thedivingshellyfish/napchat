import { t } from "../i18n/t.js";
import { sessionSet } from "../util/sessionSet.js";
import { downloadFile } from "../util/downloadFile.js";
import { slugify } from "../markdown/slugify.js";
import { buildSystemPrompt } from "../config/buildSystemPrompt.js";
import { showStatus } from "../creator/showStatus.js";
import { drawAvatar } from "../avatar/drawAvatar.js";
import { loadAvatar } from "../avatar/loadAvatar.js";
import { avatarFile } from "../avatar/avatarFile.js";
import { makeAlive } from "../live/makeAlive.js";
import { TEMPERAMENTS } from "../config/temperaments.js";
import { loadChat } from "./loadChat.js";
import { saveChat } from "./saveChat.js";
import { sendChat } from "./sendChat.js";
import { guessMood } from "./guessMood.js";
import { guessCue } from "./guessCue.js";
import { moodLabel } from "./moodLabel.js";
import { storageSet } from "../util/storageSet.js";
import { meadowGuests } from "../scene/meadowGuests.js";
import { toggleMeadowGuest } from "../scene/toggleMeadowGuest.js";
import { getApiKey } from "./getApiKey.js";
import { AI_PRESETS } from "../config/aiPresets.js";
import { renderMessage } from "./renderMessage.js";
import { chatMarkdown } from "./chatMarkdown.js";
import { recentMessages } from "./recentMessages.js";

/** Longest answer, in tokens (a few short paragraphs). */
const ANSWER_TOKENS = 400;

/**
 * Make the built-in chat of card i work: send, show the answer word
 * by word, let the avatar react; stop a running answer; save chat
 * and avatar; clear.
 * The avatar is alive: it looks at the text box while you type,
 * reacts to what the group writes (thanks, hello, a question),
 * thinks while the AI answers and shows the mood of the answer.
 *
 * @param {number} i - card position
 * @param {object} card - character card
 * @param {object} config - setup
 * @param {{user: string, bot: string}} names - who is who
 */
export function bindChat(i, card, config, names) {
  const form = document.getElementById("chat-form");
  if (!form) return;
  // Only AIs with a key get one (never a local AI or the proxy).
  const needsKey = AI_PRESETS.find((p) => p.id === config.ai.preset)
    ?.mode === "api";
  const log = document.getElementById("chat-log");
  const input = document.getElementById("chat-input");
  const thinking = document.getElementById("chat-thinking");
  const box = document.getElementById("chat-avatar");
  const moodText = document.getElementById("mood-text");
  const meadowButton = document.querySelector('[data-chat="meadow"]');
  meadowButton.setAttribute("aria-pressed",
    String(meadowGuests().includes(i)));
  document.getElementById("mood-toggle").addEventListener("change",
    (event) => {
      moodText.hidden = !event.target.checked;
      storageSet("moodText", event.target.checked ? "on" : "off");
    });
  // The normal face: the mood of the last answer, else the avatar's.
  let mood = [...loadChat(i)].reverse().find((m) => m.mood)?.mood ||
    loadAvatar(i).mood;
  const cat = makeAlive(box, {
    name: names.bot,
    mood: () => mood,
    temper: TEMPERAMENTS.find((x) => x.id === card.temper),
    draw: (face) => {
      box.querySelector(".live-cat-art").innerHTML =
        drawAvatar(loadAvatar(i), { id: "chat", mood: face });
      // The mood in words, too (switch below the cat).
      const words = moodLabel(face);
      if (words) moodText.textContent = words;
    },
  });
  const react = (next) => {
    mood = next;
    cat.react(next);
  };
  const add = (message) => {
    log.firstElementChild.insertAdjacentHTML("beforeend",
      renderMessage(message, names));
    log.scrollTop = log.scrollHeight;
  };
  const stopButton = document.getElementById("chat-stop");
  // The running answer, while one comes: stop() ends it.
  let running = null;
  const stop = () => {
    if (!running) return;
    // The button goes away: keep the focus in the chat.
    if (document.activeElement === stopButton) input.focus();
    running.abort();
  };
  stopButton.addEventListener("click", stop);
  let busy = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || busy) return;
    busy = true;
    const messages = [...loadChat(i), { role: "user", text }];
    saveChat(i, messages);
    add(messages.at(-1));
    // The cat reacts to the group too: purrs at "thanks", waves at
    // "hello", tilts its head at a question.
    const cue = guessCue(text);
    if (cue === "thanks") cat.purr();
    if (cue === "hello") cat.act("wave");
    if (cue === "question") cat.act("tilt");
    input.value = "";
    running = new AbortController();
    stopButton.hidden = false;
    thinking.hidden = false;
    cat.think(true);
    // The answer appears word by word in its own bubble. The log is
    // "busy" meanwhile, so screen readers read it once, when done.
    const growing = { item: null, frame: 0, text: "" };
    const grow = (soFar) => {
      growing.text = soFar;
      if (!growing.item) {
        thinking.hidden = true;
        log.setAttribute("aria-busy", "true");
        add({ role: "assistant", text: "" });
        growing.item = log.firstElementChild.lastElementChild;
      }
      // At most one redraw per screen frame.
      growing.frame ||= requestAnimationFrame(() => {
        growing.frame = 0;
        const near = log.scrollHeight - log.scrollTop -
          log.clientHeight < 80;
        growing.item.querySelector(".msg-text").textContent =
          growing.text;
        // Follow the text, unless someone scrolled up to read.
        if (near) log.scrollTop = log.scrollHeight;
      });
    };
    try {
      const answer = await sendChat({ baseUrl: config.ai.baseUrl,
        model: config.ai.model, key: needsKey
          ? getApiKey(config.ai.baseUrl) : "",
        system: buildSystemPrompt(card, config),
        // Only the end of a long chat (see recentMessages).
        messages: recentMessages(messages),
        onText: grow, signal: running.signal,
        maxTokens: ANSWER_TOKENS,
        temperature: config.ai.temperature });
      // Stopped halfway: keep what came, and show it was cut.
      const stopped = running.signal.aborted;
      const text = stopped && !answer.endsWith("…") ? `${answer} …`
        : answer;
      const reply = { role: "assistant", text, mood: guessMood(text) };
      saveChat(i, [...messages, reply]);
      cancelAnimationFrame(growing.frame);
      growing.item?.remove();
      add(reply);
      react(reply.mood);
      if (stopped) showStatus(t("chat.stopped"));
    } catch (error) {
      // Take the message back, so it can simply be sent again.
      cancelAnimationFrame(growing.frame);
      growing.item?.remove();
      saveChat(i, messages.slice(0, -1));
      log.firstElementChild.lastElementChild?.remove();
      input.value = text;
      // Stopped on purpose: no sad face for that.
      if (error.message !== "stopped") react("sad");
      // Behind the napchat proxy, "no" means: wrong room code.
      const code = error.message === "auth" &&
        config.ai.preset === "proxy" ? "authProxy" : error.message;
      showStatus(t(`chat.error.${code}`));
    }
    running = null;
    stopButton.hidden = true;
    log.removeAttribute("aria-busy");
    thinking.hidden = true;
    cat.think(false);
    busy = false;
  });
  // While someone types, the cat watches the text box.
  input.addEventListener("input", () => cat.watch(input));
  input.addEventListener("focus", () => cat.watch(input));
  input.addEventListener("keydown", (event) => {
    // Escape in the text box stops a running answer.
    if (event.key === "Escape" && running) {
      event.preventDefault();
      stop();
    }
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  document.getElementById("chat-help").addEventListener("close", () => {
    cat.lie(false);
    document.querySelector('[data-chat="help"]').focus();
  });
  document.querySelector(".chat").addEventListener("click", (event) => {
    const action = event.target.closest("[data-chat]")?.dataset.chat;
    // Open the creator right at the step with the key field.
    if (action === "to-key") sessionSet("creator.step", "ai");
    // The group's cat moves to the meadow in the footer (or back).
    if (action === "meadow") {
      const on = toggleMeadowGuest(i);
      meadowButton.setAttribute("aria-pressed", String(on));
      showStatus(t(on ? "chat.meadowOn" : "chat.meadowOff",
        { name: names.bot }));
    }
    const file = slugify(names.bot) || "bot";
    if (action === "export") {
      downloadFile(`napchat-chat-${file}.md`,
        chatMarkdown(config, loadChat(i), names), "text/markdown");
      showStatus(t("chat.exported"));
    } else if (action === "avatar") {
      const svg = document.querySelector("#chat-avatar svg");
      downloadFile(`napchat-avatar-${file}.svg`, avatarFile(svg),
        "image/svg+xml");
      showStatus(t("chat.exported"));
    } else if (action === "help") {
      // Stop: the chat pauses behind the help window. The cat lies
      // down quietly; a running answer stops (what came is kept).
      stop();
      document.getElementById("chat-help").showModal();
      cat.lie(true);
    } else if (action === "clear") {
      if (!window.confirm(t("chat.confirmClear"))) return;
      saveChat(i, []);
      log.firstElementChild.innerHTML = "";
      react(loadAvatar(i).mood);
      showStatus(t("chat.cleared"));
    }
  });
}
