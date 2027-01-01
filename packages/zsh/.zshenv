# XDG Base Directory - ensures consistent config paths on macOS
export XDG_CONFIG_HOME="$HOME/.config"

# Default editor
export EDITOR="nvim"

# Platform: the one place the shell checks the OS
case "$OSTYPE" in
  darwin*)
    export HOMEBREW_PREFIX="/opt/homebrew"
    export DEV_BROWSER="Ardia"
    export BROWSER="/Applications/Ardia.app/Contents/MacOS/Ardia"
    export SSH_AUTH_SOCK="$HOME/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock"
    ;;
  linux*)
    export HOMEBREW_PREFIX="/home/linuxbrew/.linuxbrew"
    # Oh My Zsh runs compinit, so Ubuntu's /etc/zsh/zshrc skips its own
    skip_global_compinit=1
    ;;
esac

# Developer directories
export PROJECTS_FOLDER="${PROJECTS_FOLDER:-$HOME/Developer}"
export REFERENCES_FOLDER="${REFERENCES_FOLDER:-$HOME/Developer/references}"

# Tool roots and global command path. Keep this file pure: no command
# substitution, no output, no interactive shell setup.
export ZSH="$HOME/.oh-my-zsh"
export BUN_INSTALL="$HOME/.bun"
export GOPATH="$HOME/go"
export HOMEBREW_NO_ENV_HINTS=1
# npm auth lives untracked so `npm login` never writes into the dotfiles tree
export NPM_CONFIG_USERCONFIG="$HOME/.config/npm/npmrc"
export NPM_CONFIG_FUND=false
# agent-browser keeps a headless Chrome for an hour after its last command by default
export AGENT_BROWSER_IDLE_TIMEOUT_MS=300000
export PATH="$HOME/.local/bin:$HOME/.claude/local:$HOME/bin:$BUN_INSTALL/bin:$GOPATH/bin:$HOME/.cargo/bin:$HOME/.antigravity/antigravity/bin:$HOME/.lando/bin:$HOMEBREW_PREFIX/opt/ruby/bin:$HOMEBREW_PREFIX/bin:$HOMEBREW_PREFIX/sbin:/usr/local/bin:${PATH:-/usr/bin:/bin:/usr/sbin:/sbin}"

# Claude Code leaves the input of some agent commands open, and no agent can type into it, so a command that reads it would never end.
[[ $ZSH_EXECUTION_STRING == 'source '*/shell-snapshots/snapshot-zsh-* ]] && exec </dev/null

# A build tool marks the folder it fills with a CACHEDIR.TAG, https://bford.info/cachedir
is_build_output() {
  local folder=${1:A}
  [[ -L $1 ]] && return 1
  while [[ $folder != / ]]; do
    [[ -f $folder/CACHEDIR.TAG && "$(<$folder/CACHEDIR.TAG)" == 'Signature: 8a477f597d28d172789f06886806bc55'* ]] && return 0
    folder=${folder:h}
  done
  return 1
}

# The Hook mark_agent_commands writes the session's id in front of each command an agent runs. A command a person types with `!` has no mark, or that of the session its own was started from.
runs_for_an_agent() {
  [[ -n ${AGENT_COMMAND-} && -z ${ZSH_SCRIPT-} && ! -o interactive ]] && [[ $AGENT_COMMAND == "${CLAUDE_CODE_SESSION_ID-}" || $AGENT_COMMAND == "${CODEX_THREAD_ID-}" ]]
}

# The folders an agent may clean, beside the temporary ones. A link that is deleted itself counts where it stands.
may_be_cleaned() {
  local target=${${1:P}:a} folder
  local folders=(${${:-$HOME/.zshenv}:P:h:h:h} $PROJECTS_FOLDER $REFERENCES_FOLDER $HOME/{Downloads,Desktop,conductor,.claude,.local/state/rulebook/sessions})
  [[ -L $1 ]] && target=${1:h:P}/${1:t}
  [[ $target == (/private|)/(tmp|var/tmp|var/folders/*/*/T)(|/*) ]] && return 0
  for folder in $folders; do
    [[ $target/ == ${folder:P}/* ]] && return 0
  done
  local listed=${(j:, :)folders}
  print -ru2 -- "rm: $target is outside the folders an agent may clean, so nothing was deleted. Those are /tmp, /var/tmp, the Mac's temporary folder of each user, ${listed//$HOME/~}."
  return 1
}

# Safe delete - moves to Trash, except what an agent or a script deletes in a temporary folder or from a build's output
rm() {
  local arg failed=0 options=() targets=() freed=() kept=()
  for arg in "$@"; do
    if [[ $arg == -- ]]; then continue
    elif [[ $arg =~ ^-[rRfidv]+$ ]]; then options+=("$arg")
    else targets+=("$arg")
    fi
  done
  if runs_for_an_agent; then
    for arg in $targets; do may_be_cleaned "$arg" || return 1; done
  fi
  for arg in $targets; do
    if [[ ! -o interactive && ${arg:A} == (/private|)/(tmp|var/tmp|var/folders)/* ]]; then freed+=("$arg")
    elif [[ ! -o interactive ]] && is_build_output "$arg"; then freed+=("$arg")
    else kept+=("$arg")
    fi
  done
  (( $#freed )) && { command rm $options -- $freed || failed=1 }
  (( $#kept )) && { trash $kept || failed=1 }
  return $failed
}

# Record each program an agent's command leaves running, for rulebook's require-stopped-programs-at-turn-end
if [[ -n $CLAUDE_CODE_SESSION_ID && ! -o interactive ]]; then
  zshexit() {
    (( ZSH_SUBSHELL )) && return
    local records="$HOME/.local/state/agent-leftovers" line words=() left=()
    for line in ${(f)"$(LC_ALL=C TZ=UTC ps -U $UID -o pgid=,pid=,lstart=,ucomm=)"}; do
      words=(${=line})
      [[ $words[1] == $$ && $words[2] != $$ && $words[8] != ps ]] && left+=("$words[2,7]")
    done
    (( $#left )) && mkdir -p "$records" && print -rl -- $left >>| "$records/$CLAUDE_CODE_SESSION_ID"
  }
fi

# Claude Code refuses bypassPermissions as root unless the machine declares itself a sandbox
(( EUID == 0 )) && export IS_SANDBOX=1

# Machine-local secrets (untracked), among them the 1Password service-account token setup.sh asks for
[[ -r "$HOME/.config/zsh/secrets.env" ]] && source "$HOME/.config/zsh/secrets.env"
