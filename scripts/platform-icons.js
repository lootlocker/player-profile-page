import { escapeHtml } from "./utils.js";

// Identity providers, spelled as the API returns them, mapped to the glyph
// shipped in styles/assets/platforms. Several ids share one glyph (the API uses
// both `epic` and `epic_games`, both `psn` and `playstation`), so the mapping is
// explicit instead of a directory listing: an id that is not here renders
// initials rather than a broken image, and adding a provider is one file plus
// one entry.
const PLATFORM_ICON_KEYS = {
  apple: "apple",
  apple_sign_in: "apple",
  apple_app_store: "apple",
  ios: "apple",
  apple_game_center: "apple_game_center",
  google: "google",
  google_sign_in: "google",
  android: "android",
  google_play: "google_play",
  google_play_store: "google_play",
  google_play_games: "google_play",
  steam: "steam",
  discord: "discord",
  epic: "epic_games",
  epic_games: "epic_games",
  xbox: "xbox",
  xbox_one: "xbox",
  psn: "psn",
  playstation: "psn",
  nintendo: "nintendo_switch",
  nintendo_switch: "nintendo_switch",
  switch: "nintendo_switch",
  twitch: "twitch",
  meta: "meta",
  luna: "luna",
  amazon_luna: "luna",
  white_label_login: "white_label_login",
  whitelabel: "white_label_login",
  oidc: "oidc",
};

// The white-label account the player signed up with is the publisher's own
// full-colour mark, so it stays an image rather than a maskable glyph.
const PUBLISHER_LOGO_SRC = "../styles/assets/platforms/logo-icon.svg";

const PUBLISHER_PROVIDER_KEYS = new Set(["credentials"]);

/**
 * The glyph key for a provider id, or null when the provider has no glyph.
 */
export function platformIconKey(provider) {
  const key = String(provider || "")
    .trim()
    .toLowerCase();
  return Object.prototype.hasOwnProperty.call(PLATFORM_ICON_KEYS, key)
    ? PLATFORM_ICON_KEYS[key]
    : null;
}

/**
 * The provider's icon cell, ready to sit inside `.platform-name`.
 *
 * The glyph is a mask painted with `currentColor`, so it follows the theme
 * without re-rendering: one file per platform instead of a light/dark pair.
 * Providers without a glyph fall back to the first two characters of
 * `initialsFrom`, which is what the table showed before icons existed.
 */
export function platformIconMarkup(provider, initialsFrom = "") {
  const providerKey = String(provider || "")
    .trim()
    .toLowerCase();

  if (PUBLISHER_PROVIDER_KEYS.has(providerKey)) {
    return `<span class="platform-name__icon provider-icon provider-icon--asset"><img class="provider-icon__img" src="${PUBLISHER_LOGO_SRC}" alt="" /></span>`;
  }

  const iconKey = platformIconKey(provider);

  if (!iconKey) {
    const initials = String(initialsFrom || provider || "")
      .trim()
      .slice(0, 2)
      .toUpperCase();
    return `<span class="platform-name__icon provider-icon"><span class="provider-icon__fallback">${escapeHtml(initials)}</span></span>`;
  }

  return `<span class="platform-name__icon provider-icon provider-icon--asset"><span class="ui-icon provider-icon__mask provider-icon__mask--${iconKey}" aria-hidden="true"></span></span>`;
}
