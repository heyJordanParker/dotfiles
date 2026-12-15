# WHY

Holds herdr's vendored Claude Code integration, stowed to `~/.claude/hooks/`.

# Facts

- `herdr-agent-state.sh` reports each session's identity to herdr at `SessionStart`, and herdr reads Claude's working, idle, and blocked state from the screen.
- Our own Hooks live in `packages/agents/hooks/`.
