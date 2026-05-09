# frozen_string_literal: true

# name: discourse-fomio-user-shell
# about: Adds a stable Fomio-owned contract around Discourse's native user content shell
# version: 0.1
# authors: OpenAI
# url: https://github.com/fomio/fomio

enabled_site_setting :fomio_user_shell_enabled

register_asset "stylesheets/common/fomio-user-shell.scss"
