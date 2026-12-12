# Plugins & Marketplace

The Process for shipping this repository's Skills and Commands to another repository as a plugin. The plugin reference at <https://code.claude.com/docs/en/plugins/manifest-reference> holds every manifest key, source type, and command.

## 1. Ship only what plugins support

- `.claude-plugin/marketplace.json` is this repository's marketplace, and its plugin source is `./packages/claude`.
- The entry sets `"strict": false`, so it is the whole plugin definition and no `plugin.json` exists. `packages/claude` is stow configuration first, so the entry owns the plugin.
- It ships `"skills": ["./skills/"]`, `"commands": ["./commands/"]`, and `"agents": []`.

### Keep Rule Files, settings, Hooks, and CLAUDE.md local
Plugins do not carry Rule Files, settings, or CLAUDE.md, and this repository's Hooks are generated for its own stow layout.
Never: list `rules/`, `settings.json`, `hooks/`, or `CLAUDE.md` in the marketplace entry.

## 2. Write plugin paths and state for any install location

### Use `${CLAUDE_PLUGIN_ROOT}` in double quotes for every path a plugin command runs
Each User installs the plugin at a different path, and an unquoted path with a space splits into two words.
Never: a `~/.claude/...` path in plugin wiring.

### Keep plugin state under `${CLAUDE_PLUGIN_DATA}`
An update overwrites the plugin's own files.

## 3. Release

### Bump `version` in the marketplace entry for every distributed change
Claude Code caches installs, so installed Users get a change only through a version bump.

### Prove it loads before calling it shipped
Run `claude plugin validate .`, `claude plugin validate packages/agents/skills`, and `claude plugin validate packages/agents/commands`, then `/plugin marketplace add ./`, then `/plugin install talents@talent-tree`, and use the shipped Skill once. `claude --plugin-dir ./packages/claude` tests one session and is never the install path.

`claude plugin validate .` does not follow the `skills` and `commands` links in `packages/claude`, so it reports them as `pathsNotRead` and checks nothing inside. The two folder runs check the files the plugin ships.
