import { escapeHtml } from "../markdown/escapeHtml.js";

/**
 * The whole chat for the A4 print. Hidden on screen (the chat is one
 * step back); printed only if the group wants it.
 *
 * @param {object[]} messages - chat messages
 * @param {{user: string, bot: string}} names - who is who
 * @param {string} title - heading
 * @returns {string} HTML
 */
export function printChat(messages, names, title) {
  const rows = messages.map((m) => `<li><strong>${escapeHtml(
    m.role === "assistant" ? names.bot : names.user)}:</strong>
    ${escapeHtml(m.text)}</li>`).join("");
  return `<section class="print-chat print-only">
    <h2>${title}</h2><ol class="print-chat-list">${rows}</ol></section>`;
}
