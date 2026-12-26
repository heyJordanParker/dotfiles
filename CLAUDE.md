# WHY

Reproducible macOS and Linux environment setup and Claude Code plugin distribution from a single repository: GNU Stow lays every package down at its target, and the `claude` package doubles as the plugin marketplace source.

# Facts

- The Prompt Architecture lives in `docs/architecture/Architecture.md`.
- Decisions live in `docs/architecture/decisions/`.
- This repository's Rules live in `.claude/rules/`.
- `packages/agents` is the source of truth for shared Skills, Agents, Commands, and Hooks.
- The `claude` package stows to `~/.claude/`, where its `CLAUDE.md` becomes the user-global CLAUDE.md.
- `packages/claude`'s `agents`, `commands`, and `skills` are symlinks into `packages/agents`.
- The `rulebook` package stows to `~/.config/rulebook/`: the global rulebook config, the rules it checks every Prompt with, and their tests.
- `scripts/sync.py` restows packages and generates Hook wiring.
- `packages/bin/tools-autoupdate dotfiles` runs every 5 minutes on every computer, so a commit pushed to `master` reaches each copy of this repository, which keeps its uncommitted edits. A copy that is stuck for an hour messages the dotfiles orchestrator. Its log is `~/Library/Logs/dotfiles-autoupdate.log`, or `journalctl --user -u dotfiles-autoupdate` on Linux.
- Plugin packaging dereferences `packages/claude` symlinks into real files in the plugin cache.
- Our codex settings and Hook wiring live in `packages/codex-system/config.toml`, stowed to `/etc/codex`, codex's read-only system layer. Herdr's own session Hook lives in `packages/codex/hooks.json`, stowed to `~/.codex/hooks.json`. `~/.codex/config.toml` is codex's own local file, never committed, where it writes project trust and app state.
- Codex doesn't open the files an `@` line names, so `scripts/sync.py` writes `packages/codex/AGENTS.md`, which git ignores and stow links to `~/.codex/AGENTS.md`: `packages/claude/CLAUDE.md` with the text of each principle and of `Domain.md` in place of its `@` line.
- The Brewfile installs `moshi-hook`; `setup.sh` starts its daemon through `brew services`, or through `moshi-hook service install` on a Linux computer with systemd whose Moshi is not from Homebrew, and enables Remote Login on macOS, `moshi` serves the Moshi Desktop web client on `127.0.0.1:24544`, and `moshi-hook host setup` prints an Easy Pair QR code that only the Architect can scan.
- `setup.sh` installs bun with Bun's own installer at `~/.bun/bin/bun`, never Homebrew. Homebrew installs every program read-only, and a read-only bun leaves an 88 MB copy of itself in the working folder after every `bun build --compile` (oven-sh/bun pull request 46624). The installer runs with `SHELL=/bin/sh`, so it writes no line into the stowed `.zshrc`. `.zsh_completions.zsh` holds bun's completions, and `bun upgrade` updates it.
- `setup.sh` and `packages/zsh/.zshenv` each check the platform once, at their top, and `scripts/stow.py` checks it once in `restow()`, against its `PLATFORM_ONLY` table. On Omarchy, the Arch Linux desktop, `restow()` leaves out the packages in `OMARCHY_SETS`, because Omarchy sets those programs' look itself. `setup.sh` installs `Brewfile` on every machine, then `Brewfile.macos` or `Brewfile.linux`, and runs Homebrew as the `linuxbrew` account on a Linux machine set up as root, because Homebrew refuses root.
- `packages/zsh/.zshenv` sets `PROJECTS_FOLDER` and `REFERENCES_FOLDER`. Scripts, Skills, and rulebook rules reach those folders through them, with the same defaults, so the same files work on every machine.
- `master` is the development branch and also production: the plugin marketplace and `setup.sh` read it, so this repository has no separate production branch.
