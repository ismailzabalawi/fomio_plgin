# discourse-fomio-user-shell

Canonical source location in the Fomio monorepo:

`plugins/discourse/discourse-fomio-user-shell/`

For local Discourse development, this plugin can be mirrored into:

`discourse/plugins/discourse-fomio-user-shell/`

Minimal Fomio plugin that decorates Discourse's native user Me shell with a stable, Fomio-owned contract.

## Why this exists

Discourse already renders the user leaf stack inside `.new-user-content-wrapper`, with the native secondary navigation and `#user-content` as siblings. Fomio's current theme can style and prepend menus there, but it has to target core selectors directly. This plugin adds an additive contract so future Option 3 work can depend on stable Fomio markers instead of fragile DOM assumptions.

## What it provides

When enabled on supported Me routes, the plugin decorates the existing native shell with:

- `.fomio-user-shell`
- `[data-fomio-user-shell="true"]`
- `[data-fomio-user-section="activity|notifications|messages|preferences|invites"]`
- `[data-fomio-user-secondary-nav]`
- `[data-fomio-user-content]`

The plugin does not replace routes, data loading, forms, message lists, invite lists, notification streams, or pagination.

## Scope

Supported routes:

- `userActivity.*`
- `userNotifications.*`
- `userPrivateMessages.*`
- `preferences.*`
- `userInvited*`

Fallback URL matching is included for `/my/preferences` and message routes during transitional router states.

## Settings

- `fomio_user_shell_enabled` — default `false`
- `fomio_user_shell_mobile_only` — default `true`
- `fomio_user_shell_debug` — default `false`

## Enable / disable

1. Enable `fomio_user_shell_enabled`.
2. Leave `fomio_user_shell_mobile_only` on unless desktop parity is explicitly needed.
3. Optionally enable `fomio_user_shell_debug` to draw a dashed outline around the decorated shell.

Disable the feature by turning `fomio_user_shell_enabled` back off. The plugin is additive and does not alter core templates.

## Known limitations

- This plugin does not create a new wrapper outlet in core.
- It depends on Discourse continuing to render `.new-user-content-wrapper`, `.user-navigation.user-navigation-secondary`, and `#user-content` for the supported user routes.
- It does not solve true in-card DOM containment by itself; it establishes a safer contract for the theme to build on.
