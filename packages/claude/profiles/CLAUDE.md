# WHY

Swappable Claude Code configuration directories for jobs that need different settings, Rules, Skills, Agents, Commands, Hooks, or credentials from the default Claude Code setup.

# Facts

- A profile is the Claude Code config directory (`CLAUDE_CONFIG_DIR`) of the sessions launched on it.
- Each Agent or Skill in a profile is the profile's own file or a symlink to its copy in `packages/agents`.
- Every profile's `settings.json` sets `cleanupPeriodDays: 100000000`, because each profile keeps its own `projects/` folder and Claude Code deletes its transcripts after 30 days without it.
