import { t } from "../i18n/t.js";
import { FURS, EYES, NOSES, PATTERNS, MOODS } from "./avatarParts.js";
import { dotSwatches } from "./dotSwatches.js";
import { fieldRadios } from "../creator/fieldRadios.js";

/**
 * The "Look" tab of the avatar builder: fur, eyes and nose as colour
 * dots, pattern and face as chips.
 *
 * @param {object} avatar - current avatar
 * @returns {string} HTML (the fields; the <form> is in avatarStudio)
 */
export function studioForm(avatar) {
  const sw = (list, group) => list.map((x) => ({ id: x.id,
    value: x.fur || x.value, label: t(`avatar.${group}.${x.id}`) }));
  const radios = (list, group) => list.map((id) =>
    ({ value: id, label: t(`avatar.${group}.${id}`) }));
  return `<div class="dot-groups">
    ${dotSwatches("av-fur", t("avatar.furTitle"), sw(FURS, "fur"),
      avatar.fur)}
    ${dotSwatches("av-eyes", t("avatar.eyesTitle"), sw(EYES, "eyes"),
      avatar.eyes)}
    ${dotSwatches("av-nose", t("avatar.noseTitle"), sw(NOSES, "nose"),
      avatar.nose)}</div>
    ${fieldRadios("av-pattern", t("avatar.patternTitle"),
      radios(PATTERNS, "pattern"), avatar.pattern)}
    ${fieldRadios("av-mood", t("avatar.moodTitle"),
      radios(MOODS, "mood"), avatar.mood)}`;
}
