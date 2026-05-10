const SECTION_ROUTES = [
  ["userActivity", "activity"],
  ["userNotifications", "notifications"],
  ["userPrivateMessages", "messages"],
  ["preferences", "preferences"],
  ["userInvited", "invites"],
];

const SECTION_PATHS = [
  [/^\/u\/[^/]+\/activity(?:\/|$)/, "activity"],
  [/^\/u\/[^/]+\/notifications(?:\/|$)/, "notifications"],
  [/^\/(?:u\/[^/]+|my)\/messages(?:\/|$)/, "messages"],
  [/^\/(?:u\/[^/]+\/preferences|my\/preferences)(?:\/|$)/, "preferences"],
  [/^\/u\/[^/]+\/invited(?:\/|$)/, "invites"],
];

const PRIMARY_CONTENT_SELECTOR = ":scope > #user-content";
const INVITES_FALLBACK_CONTENT_SELECTOR = ":scope > .user-content";

export function resolveFomioUserSection({ routeName, currentURL } = {}) {
  if (routeName) {
    const match = SECTION_ROUTES.find(([prefix]) => routeName.startsWith(prefix));
    if (match) {
      return match[1];
    }
  }

  const path = (currentURL || "").split("?")[0];
  if (!path) {
    return null;
  }

  const match = SECTION_PATHS.find(([pattern]) => pattern.test(path));
  return match ? match[1] : null;
}

export function shouldApplyFomioUserShell({
  siteSettings,
  site,
  routeName,
  currentURL,
} = {}) {
  if (!siteSettings?.fomio_user_shell_enabled) {
    return false;
  }

  if (siteSettings.fomio_user_shell_mobile_only && !site?.mobileView) {
    return false;
  }

  return Boolean(resolveFomioUserSection({ routeName, currentURL }));
}

export function findFomioUserContentElement(wrapper, section) {
  const primaryContent = wrapper?.querySelector(PRIMARY_CONTENT_SELECTOR);
  if (primaryContent) {
    return primaryContent;
  }

  if (section !== "invites") {
    return null;
  }

  return wrapper?.querySelector(INVITES_FALLBACK_CONTENT_SELECTOR) || null;
}
