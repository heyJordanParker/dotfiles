# Plugins & Marketplace

The Process for shipping a repository's Skills and Commands to another one as a plugin. The plugin reference at <https://code.claude.com/docs/en/plugins/manifest-reference> holds every manifest key, source type, and command.

## 1. Ship only what plugins support

Plugins do not carry Rule Files, settings, or CLAUDE.md.

IF the plugin's folder serves another purpose first:
### Set `"strict": false` in its marketplace entry
The entry is then the whole plugin definition, and no `plugin.json` exists.

## 2. Write plugin paths and state for any install location

### Use `${CLAUDE_PLUGIN_ROOT}` in double quotes for every path a plugin command runs
Each User installs the plugin at a different path, and an unquoted path with a space splits into two words.
Never: a `~/.claude/...` path in plugin wiring.

### Keep plugin state under `${CLAUDE_PLUGIN_DATA}`
An update overwrites the plugin's own files.

## 3. Release

### Bump `version` for every distributed change
Claude Code caches installs, so installed Users get a change only through a version bump.

### Prove it loads before calling it shipped
Run `claude plugin validate .`, then `/plugin marketplace add ./`, then `/plugin install <plugin>@<marketplace>`, and use the shipped Skill once. `claude --plugin-dir <the plugin's folder>` tests one session and is never the install path.

`claude plugin validate .` does not follow links, so it reports a linked folder as `pathsNotRead` and checks nothing inside. Validate each linked folder on its own.
