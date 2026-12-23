# Talent Tree

Overpowered Claude Code talents to power level your software architecture.

## Install Talents

Requires [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

```bash
/plugin marketplace add heyJordanParker/dotfiles
/plugin install talents@talent-tree
```

### Talents

Invoked as `/talents:<name>`:

- **board**: track a piece of work as one thread in its project's Board channel, from triage to release
- **capabilities**: write a Module's Capabilities.md, what the Module lets its Users do, one per line
- **cc**: write and fix Claude Code skills, agents, commands, hooks, rules, and CLAUDE.md
- **commit**: commit your own changes with a type prefix, a Problem and Solution body, and a file tree
- **create-loop**: write a repository its own work loop, with a queue, fixed stages, a cron tick whose hooks put the whole Process into every tick, and a 4-hour retro
- **create-verification**: write a repository its own verify Skill, which launches the app and drives each Critical Path
- **critical-path**: measure the blast radius of a risky change, and wait for the Architect only on actions outside the repository
- **debug**: systematic debugging that traces the root cause before any fix
- **design**: UI components, styling, CSS architecture, and interaction decisions
- **discover**: find every option that solves a problem before proposing one
- **domain-design**: build a project's Domain.md and record its Decisions
- **handoff**: compact the conversation into a handoff document for another agent
- **modeling**: turn a shaped change into a database schema, UX flows, and architecture
- **module**: write a Module's Module.md, its Public API and the Modules it depends on
- **naming**: name a code identifier, or review the names code already has
- **orchestrate**: run work through subagents: the agent decides every change, dispatches subagents through task.md, and judges what returns
- **plan-tests**: list the tests a change needs before any code is written
- **pragmatic-engineering**: keep engineering boring and complete
- **precedent**: copy a whole system from one established, modern system instead of designing it
- **present**: present proposals and findings so the reader can act on them
- **prove**: prove work is done by running it the way the User does, and write the Evidence
- **rank**: score a set of options and order them
- **references**: read another project's source code from a local copy, ours or a third party's
- **remember**: turn a correction into a change that stops every agent from repeating it
- **research**: source-grounded research of current library, API, framework, and vendor behavior
- **retro**: a postmortem of recent sessions: each correction, its root cause, and the fix /remember lands
- **shaping**: shape a rough idea into requirements, boundaries, and solution options
- **show-me**: draw every code change as a diff, an annotated file tree, or a diagram
- **slicing**: break a modeled change into vertical slices with acceptance criteria
- **tdd**: implement an approved change one Capability at a time, test first
- **understand**: deep research of the systems behind a change, written up for another agent
- **write-test**: write one test that goes red when the app loses a Capability

Principles load on their own when their moment comes, and the global CLAUDE.md indexes them: `principle-work-backwards`, `principle-no-creativity`, `principle-make-it-obvious`, `principle-one-system-precedent`, `principle-own-the-outcome`, `principle-good-architecture-deletes`, `principle-five-step-algorithm`, `principle-api-first`, `principle-only-excellent-ux`, `principle-dont-break-userspace`, `principle-one-way`, `principle-solve-the-root-cause`, `principle-code-sets-the-pattern`, `principle-zero-trust`, `principle-delivered-work-is-fast`, `principle-prove-by-running`, and `principle-need-to-know`.

### Commands

Also invoked as `/talents:<name>`:

- **copy-plan-path**: copy the current plan path to the clipboard
- **copy-shaping-dir**: copy the current shaping directory path to the clipboard
- **copy-transcript-path**: copy the current conversation transcript path to the clipboard

### Agents

The marketplace install ships only skills and commands, never agents. To use the agents in `packages/agents/agents/`, copy the files you want into your own `~/.claude/agents/` or `<repo>/.claude/agents/`:

```bash
git clone https://github.com/heyJordanParker/dotfiles.git /tmp/dotfiles
cp /tmp/dotfiles/packages/agents/agents/explorer.md ~/.claude/agents/
cp /tmp/dotfiles/packages/agents/agents/researcher.md ~/.claude/agents/
# ... and any others you want
```

The split worth knowing:

- **explorer**: in-codebase architectural mapping ("where is X used", "how does Y work end-to-end")
- **researcher**: external research (library docs, APIs, framework references, web lookups)

No agent preloads a Skill: each Skill loads when its description matches the work. The agents use [agent-browser](https://github.com/vercel-labs/agent-browser) for browsers, and [impeccable](https://github.com/pbakaus/impeccable) for frontend design, so install those plugins first.

### Safe Delete

Claude loves running `rm -rf`. Protect yourself by replacing `rm` with [trash](https://github.com/ali-rantakari/trash) so deleted files go to macOS Trash instead of being permanently destroyed:

```bash
brew install trash
```

Then replace `rm` in your shell profile:

```bash
cat >> ~/.zshenv << 'EOF'
# Safe delete - moves to Trash, except what an agent or a script deletes in a temporary folder
rm() {
  local arg failed=0 options=() temporary=() kept=()
  for arg in "$@"; do
    if [[ $arg == -- ]]; then continue
    elif [[ $arg =~ ^-[rRfidv]+$ ]]; then options+=("$arg")
    elif [[ ! -o interactive && ${arg:A} == (/private|)/(tmp|var/folders)/* ]]; then temporary+=("$arg")
    else kept+=("$arg")
    fi
  done
  (( $#temporary )) && { command rm $options -- $temporary || failed=1 }
  (( $#kept )) && { trash $kept || failed=1 }
  return $failed
}
EOF
```

What Claude deletes from a project goes to the Trash, so you can undo it. What it deletes from a temporary folder is gone for good, so its test data never fills your disk. What you delete in your terminal always goes to the Trash.

---

## Dotfiles

macOS and Linux (Debian or Ubuntu) dotfiles managed with [GNU Stow](https://www.gnu.org/software/stow/).

### New Machine Setup

One-line bootstrap (clones to `~/dotfiles`, then runs setup):

```bash
curl -fsSL https://raw.githubusercontent.com/heyJordanParker/dotfiles/master/setup.sh | bash
```

To clone elsewhere, do it yourself first; setup will run from whichever path you pick:

```bash
git clone https://github.com/heyJordanParker/dotfiles.git <path>
cd <path> && ./setup.sh
```

Either way installs Homebrew, the packages from `Brewfile` and `Brewfile.macos` or `Brewfile.linux`, Claude Code, bun, and the rulebook mod, links the configs, and signs in to GitHub, Cloudflare, and 1Password. On Linux it runs as root or as a user with sudo, and as root it runs Homebrew as a `linuxbrew` account.

### Manual Usage

Each subdirectory of `packages/` is a stow package. Its contents are exactly what should land at the package's stow target, with no inner mirror wrappers. The package-to-target mapping lives in `scripts/stow.py`.

```bash
# Add a new config — example: 'newapp' targets ~/.config/newapp/
cd <repo>/packages
mkdir -p newapp
mv ~/.config/newapp/* newapp/
stow -t ~/.config/newapp newapp

# Remove symlinks
stow -D -t ~/.config/newapp newapp

# Re-link after changes
stow -R -t ~/.config/newapp newapp
```

### Structure

Stow packages live under `dotfiles/packages/<pkg>/`. Each package contains the actual files that get symlinked to its target. `CLAUDE.md` describes the full architecture.
