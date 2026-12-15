---
paths:
  - "packages/claude/**"
  - ".claude-plugin/**"
---

### Keep local config out of plugin distribution
Never commit `settings.json`, `CLAUDE.md`, or other local config to plugin distribution. Local config stays local. Plugin consumers get Skills and Commands; never Hooks, Rules, or settings.

### Keep Rules out of the plugin manifest
Never put Rules in the plugin manifest. The plugin schema does not support them.

IF adding a Skill or Command:
### Add it under `packages/agents`
The source of truth is `packages/agents/skills/<name>/SKILL.md` or `packages/agents/commands/<name>.md`. The stow links and the committed `claude/skills → ../agents/skills` / `claude/commands → ../agents/commands` symlinks distribute it everywhere.

IF releasing plugin changes:
### Bump, validate, and install locally
Bump `version` in `marketplace.json`, then run /cc's plugins-marketplace.md validation and install steps. Consumers get updates only on a bump.
