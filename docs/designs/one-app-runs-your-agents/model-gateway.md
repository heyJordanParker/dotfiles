# How model-gateway works, and where

Part of [the design](design.md).

CLIProxyAPI runs unchanged, as its own process on the server's device, so a server release cuts no reply. infinity's install puts it there with our routing plugin and keeps both current, as oneclaude's install does today. The calls:
- the harness → CLIProxyAPI: every model request, with the session's id.
- infinity server → CLIProxyAPI's management API: accounts, logins, usage.
- infinity server → our plugin: each session's agent, project, and filters, as oneclaude's mod sends them today.
- our plugin → a filter's address: each request and response event, as Envoy's external processing does. `recall` is one.

infinity builder's part: it starts each harness pointed at model-gateway, with the session's id on each request. Today oneclaude's mod does that inside Claude Code. When model-gateway can't be reached, I propose that the builder points the harness at the device's own login, and back once it answers.
