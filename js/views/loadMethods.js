import { METHODS } from "../app/methods.js";
import { loadMarkdown } from "../markdown/loadMarkdown.js";

/**
 * Load the info of all ready-made methods at the same time.
 * Methods that could not be loaded are left out.
 *
 * @returns {Promise<{id: string, meta: object}[]>}
 */
export async function loadMethods() {
  const files = await Promise.all(
    METHODS.map((id) => loadMarkdown(`methods/${id}`)));
  return METHODS.map((id, i) => ({ id, meta: files[i]?.meta }))
    .filter((m) => m.meta);
}
