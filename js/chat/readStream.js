/**
 * Read an answer that arrives word by word ("server-sent events",
 * the OpenAI-compatible stream: lines "data: {…}", at the end
 * "data: [DONE]").
 *
 * Calls `onText` with the whole text so far after every piece and
 * `alive` whenever bytes arrive (to restart the waiting time).
 * If the connection breaks (or the group stops the answer) after
 * some text came, that text is kept: half an answer is better than
 * none. An answer the AI cut off at its length limit ends with " …".
 * Lines may end with "\n", "\r\n" or "\r" (all three are allowed
 * in server-sent events; e.g. llama-cpp-python sends "\r\n"), and the
 * last line counts even without a line end.
 *
 * @param {Response} response - the open fetch response
 * @param {(text: string) => void} onText - the text so far
 * @param {() => void} alive - called whenever bytes arrive
 * @returns {Promise<string>} the whole text (maybe "")
 */
export async function readStream(response, onText, alive) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let rest = "";
  let text = "";
  let cut = false;
  /** Take one line "data: {…}" and add its piece of text. */
  const take = (line) => {
    const data = line.match(/^data:\s?(.*)$/)?.[1]?.trim();
    if (!data || data === "[DONE]") return;
    let piece = null;
    try {
      piece = JSON.parse(data);
    } catch {
      return;
    }
    if (piece.error && !text) throw new Error("server");
    if (piece.choices?.[0]?.finish_reason === "length") cut = true;
    const more = piece.choices?.[0]?.delta?.content;
    if (typeof more === "string" && more) {
      text += more;
      onText(text);
    }
  };
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      alive();
      rest += decoder.decode(value, { stream: true });
      const lines = rest.split(/\r\n|\r|\n/);
      // The last piece may be half a line: keep it for later.
      rest = lines.pop();
      lines.forEach(take);
    }
    // The end: what is left is a whole line, even without "\n".
    take(rest + decoder.decode());
  } catch (error) {
    if (!text) throw error;
  }
  return cut && text.trim() ? `${text.trimEnd()} …` : text;
}
