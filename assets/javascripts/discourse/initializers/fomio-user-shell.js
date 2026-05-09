import { scheduleOnce } from "@ember/runloop";
import {
  resolveFomioUserSection,
  shouldApplyFomioUserShell,
} from "discourse/plugins/discourse-fomio-user-shell/discourse/lib/fomio-user-shell";

const MAX_SYNC_ATTEMPTS = 12;
const WRAPPER_SELECTOR = "#main-outlet .user-main .new-user-content-wrapper";
const NAV_SELECTOR = ":scope > .user-navigation.user-navigation-secondary";
const CONTENT_SELECTOR = ":scope > #user-content";

function cleanupDecorations() {
  document.querySelectorAll("[data-fomio-user-shell]").forEach((element) => {
    delete element.dataset.fomioUserShell;
    delete element.dataset.fomioUserSection;
    delete element.dataset.fomioUserShellDebug;
    element.classList.remove("fomio-user-shell");
  });

  document
    .querySelectorAll("[data-fomio-user-secondary-nav], [data-fomio-user-content]")
    .forEach((element) => {
      delete element.dataset.fomioUserSecondaryNav;
      delete element.dataset.fomioUserContent;
      delete element.dataset.fomioUserSection;
    });
}

function decorateShell({ router, site, siteSettings }, attempts = 0) {
  cleanupDecorations();

  const routeName = router.currentRouteName || "";
  const currentURL = router.currentURL || "";

  if (
    !shouldApplyFomioUserShell({
      siteSettings,
      site,
      routeName,
      currentURL,
    })
  ) {
    return;
  }

  const wrapper = document.querySelector(WRAPPER_SELECTOR);
  const nav = wrapper?.querySelector(NAV_SELECTOR);
  const content = wrapper?.querySelector(CONTENT_SELECTOR);

  if (!wrapper || !nav || !content) {
    if (attempts < MAX_SYNC_ATTEMPTS) {
      requestAnimationFrame(() =>
        decorateShell({ router, site, siteSettings }, attempts + 1)
      );
    }
    return;
  }

  const section = resolveFomioUserSection({ routeName, currentURL });
  if (!section) {
    return;
  }

  wrapper.classList.add("fomio-user-shell");
  wrapper.dataset.fomioUserShell = "true";
  wrapper.dataset.fomioUserSection = section;

  if (siteSettings.fomio_user_shell_debug) {
    wrapper.dataset.fomioUserShellDebug = "true";
  }

  nav.dataset.fomioUserSecondaryNav = "true";
  nav.dataset.fomioUserSection = section;

  content.dataset.fomioUserContent = "true";
  content.dataset.fomioUserSection = section;
}

export default {
  name: "fomio-user-shell",

  initialize(container) {
    const router = container.lookup("service:router");
    const site = container.lookup("service:site");
    const siteSettings = container.lookup("service:site-settings");

    const syncDecorations = () =>
      scheduleOnce("afterRender", null, decorateShell, {
        router,
        site,
        siteSettings,
      });

    router.on("routeDidChange", syncDecorations);
    syncDecorations();
  },
};
