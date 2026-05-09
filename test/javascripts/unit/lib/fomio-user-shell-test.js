import {
  resolveFomioUserSection,
  shouldApplyFomioUserShell,
} from "discourse/plugins/discourse-fomio-user-shell/discourse/lib/fomio-user-shell";
import { module, test } from "qunit";

module("Fomio User Shell | Unit | lib", function () {
  test("resolves supported sections from route names", function (assert) {
    assert.strictEqual(
      resolveFomioUserSection({ routeName: "userActivity.topics" }),
      "activity"
    );
    assert.strictEqual(
      resolveFomioUserSection({ routeName: "userNotifications.responses" }),
      "notifications"
    );
    assert.strictEqual(
      resolveFomioUserSection({ routeName: "userPrivateMessages.user.sent" }),
      "messages"
    );
    assert.strictEqual(
      resolveFomioUserSection({ routeName: "preferences.security" }),
      "preferences"
    );
    assert.strictEqual(
      resolveFomioUserSection({ routeName: "userInvited.show" }),
      "invites"
    );
  });

  test("falls back to canonical URLs when route names are unavailable", function (assert) {
    assert.strictEqual(
      resolveFomioUserSection({ currentURL: "/my/preferences/security" }),
      "preferences"
    );
    assert.strictEqual(
      resolveFomioUserSection({ currentURL: "/u/soma/messages/group/staff" }),
      "messages"
    );
    assert.strictEqual(
      resolveFomioUserSection({ currentURL: "/latest" }),
      null
    );
  });

  test("applies only when enabled and in the allowed viewport", function (assert) {
    const siteSettings = {
      fomio_user_shell_enabled: true,
      fomio_user_shell_mobile_only: true,
    };

    assert.true(
      shouldApplyFomioUserShell({
        siteSettings,
        site: { mobileView: true },
        routeName: "userActivity.index",
      })
    );

    assert.false(
      shouldApplyFomioUserShell({
        siteSettings,
        site: { mobileView: false },
        routeName: "userActivity.index",
      })
    );

    assert.false(
      shouldApplyFomioUserShell({
        siteSettings: {
          fomio_user_shell_enabled: false,
          fomio_user_shell_mobile_only: false,
        },
        site: { mobileView: true },
        routeName: "userActivity.index",
      })
    );
  });
});
