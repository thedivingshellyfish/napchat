import { viewHome } from "../views/viewHome.js";
import { viewMethods } from "../views/viewMethods.js";
import { viewMethod } from "../views/viewMethod.js";
import { viewPage } from "../views/viewPage.js";
import { viewNotFound } from "../views/viewNotFound.js";
import { viewCreator } from "../creator/viewCreator.js";
import { viewPlay } from "../play/viewPlay.js";
import { viewCard } from "../play/viewCard.js";
import { viewLoad } from "../play/viewLoad.js";
import { viewPreset } from "../play/viewPreset.js";

/**
 * Build the page for a route.
 *
 * @param {object} route - result of parseRoute
 * @returns {Promise<{title: string, html: string, bind?: Function}>}
 */
export async function pickView(route) {
  switch (route.view) {
    case "home": return viewHome();
    case "methods": return viewMethods();
    case "method": return viewMethod(route.id);
    case "page": return viewPage(route.id);
    case "creator": return viewCreator();
    case "play": return viewPlay(Boolean(route.edit));
    case "card": return viewCard(route.id);
    case "load": return viewLoad(route.id);
    case "preset": return viewPreset(route.id);
    default: return viewNotFound();
  }
}
