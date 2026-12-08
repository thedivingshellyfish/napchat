/** How many chat messages go to the AI at most (about 10 rounds). */
export const RECENT_MESSAGES = 20;

/**
 * The end of a chat that is sent to the AI. Long chats would cost
 * more and more with every message, and small local models lose the
 * thread (or answer nothing) when their memory is full. The bot
 * instruction is sent anyway, so the character stays the same.
 *
 * The part starts with a message of the group: some AIs refuse a
 * chat that starts with an answer.
 *
 * @param {object[]} messages - the whole chat [{ role, text }]
 * @param {number} [max=RECENT_MESSAGES] - most messages to keep
 * @returns {object[]} the last messages (at most max)
 */
export function recentMessages(messages, max = RECENT_MESSAGES) {
  const recent = messages.slice(-max);
  const first = recent.findIndex((m) => m.role === "user");
  return first > 0 ? recent.slice(first) : recent;
}
