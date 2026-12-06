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
import { loadChat } from "./loadChat.js";
import { saveChat } from "./saveChat.js";
import { sendChat } from "./sendChat.js";
import { guessMood } from "./guessMood.js";
import { getApiKey } from "./getApiKey.js";
import { renderMessage } from "./renderMessage.js";
import { chatMarkdown } from "./chatMarkdown.js";

/**
 * Make the built-in chat of card i work: send, show the answer, let
 * the avatar react; save chat and avatar; clear.
 * The avatar is alive: it looks at the text box while you type,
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
  const log = document.getElementById("chat-log");
  const input = document.getElementById("chat-input");
  const thinking = document.getElementById("chat-thinking");
  const box = document.getElementById("chat-avatar");
  // The normal face: the mood of the last answer, else the avatar's.
  let mood = [...loadChat(i)].reverse().find((m) => m.mood)?.mood ||
    loadAvatar(i).mood;
  const cat = makeAlive(box, {
    name: names.bot,
    mood: () => mood,
    draw: (face) => {
      box.querySelector(".live-cat-art").innerHTML =
        drawAvatar(loadAvatar(i), { id: "chat", mood: face });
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
  let busy = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || busy) return;
    busy = true;
    const messages = [...loadChat(i), { role: "user", text }];
    saveChat(i, messages);
    add(messages.at(-1));
    input.value = "";
    thinking.hidden = false;
    cat.think(true);
    try {
      const answer = await sendChat({ baseUrl: config.ai.baseUrl,
        model: config.ai.model, key: getApiKey(),
        system: buildSystemPrompt(card, config), messages });
      const reply = { role: "assistant", text: answer,
        mood: guessMood(answer) };
      saveChat(i, [...messages, reply]);
      add(reply);
      react(reply.mood);
    } catch (error) {
      // Take the message back, so it can simply be sent again.
      saveChat(i, messages.slice(0, -1));
      log.firstElementChild.lastElementChild?.remove();
      input.value = text;
      react("sad");
      showStatus(t(`chat.error.${error.message}`));
    }
    thinking.hidden = true;
    cat.think(false);
    busy = false;
  });
  // While someone types, the cat watches the text box.
  input.addEventListener("input", () => cat.watch(input));
  input.addEventListener("focus", () => cat.watch(input));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  document.getElementById("chat-key")?.addEventListener("change",
    (event) => {
      sessionSet("apikey", event.target.value.trim() || null);
      event.target.value = "";
      event.target.placeholder = getApiKey() ? t("chat.keySaved") : "";
      showStatus(t(getApiKey() ? "chat.keyStored" : "chat.keyCleared"));
    });
  document.getElementById("chat-help").addEventListener("close", () => {
    cat.lie(false);
    document.querySelector('[data-chat="help"]').focus();
  });
  document.querySelector(".chat").addEventListener("click", (event) => {
    const action = event.target.closest("[data-chat]")?.dataset.chat;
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
      // down quietly; a running answer is still saved.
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
