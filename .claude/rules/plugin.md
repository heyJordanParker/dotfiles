---
paths:
  - "packages/claude/**"
  - ".claude-plugin/**"
---

### Keep local config out of plugin distribution
Never commit `settings.json`, `CLAUDE.md`, or other local config to plugin distribution. Local config stays local. Plugin consumers get Skills and Commands; never Hooks, Rules, or settings.

### Keep Rules out of the plugin manifest
Never put Rules in the plugin manifest. The plugin schema does not support them.

### Define the whole plugin in its marketplace entry
`.claude-plugin/marketplace.json` is this repository's marketplace, and its plugin source is `./packages/claude`. That folder is stow configuration first, so the entry sets `"strict": false` and no `plugin.json` exists. It ships `"skills": ["./skills/"]`, `"commands": ["./commands/"]`, and `"agents": []`.
Never: `hooks/` in the entry, because our Hooks are generated for this repository's stow layout.

IF adding a Skill or Command:
### Add it under `packages/agents`
The source of truth is `packages/agents/skills/<name>/SKILL.md` or `packages/agents/commands/<name>.md`. The stow links and the committed `claude/skills → ../agents/skills` / `claude/commands → ../agents/commands` symlinks distribute it everywhere.

IF releasing plugin changes:
### Bump, validate, and install locally
Bump `version` in `marketplace.json`, then run the steps of /cc's plugins-marketplace.md, with `talents@talent-tree` as the plugin. `packages/claude` links to the Skills and the Commands, so also run `claude plugin validate packages/agents/skills` and `claude plugin validate packages/agents/commands`. Consumers get updates only on a bump.
