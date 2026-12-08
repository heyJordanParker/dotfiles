# XDG Base Directory - ensures consistent config paths on macOS
export XDG_CONFIG_HOME="$HOME/.config"

# Default editor
export EDITOR="nvim"

# Developer directories
export PROJECTS_FOLDER="${PROJECTS_FOLDER:-$HOME/Developer}"
export REFERENCES_FOLDER="${REFERENCES_FOLDER:-$HOME/Developer/references}"

# Tool roots and global command path. Keep this file pure: no command
# substitution, no output, no interactive shell setup.
export ZSH="$HOME/.oh-my-zsh"
export BUN_INSTALL="$HOME/.bun"
export GOPATH="$HOME/go"
export DEV_BROWSER="Ardia"
export BROWSER="/Applications/Ardia.app/Contents/MacOS/Ardia"
export SSH_AUTH_SOCK="$HOME/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock"
export HOMEBREW_NO_ENV_HINTS=1
# npm auth lives untracked so `npm login` never writes into the dotfiles tree
export NPM_CONFIG_USERCONFIG="$HOME/.config/npm/npmrc"
export NPM_CONFIG_FUND=false
export PATH="$HOME/.local/bin:$HOME/.claude/local:$HOME/bin:$BUN_INSTALL/bin:$GOPATH/bin:$HOME/.antigravity/antigravity/bin:$HOME/.lando/bin:/opt/homebrew/opt/ruby/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:${PATH:-/usr/bin:/bin:/usr/sbin:/sbin}"

# Safe delete - moves to Trash instead of permanent deletion
rm() {
  local args=()
  for arg in "$@"; do
    [[ "$arg" =~ ^-[rRfidv]+$ ]] && continue
    args+=("$arg")
  done
  trash "${args[@]}"
}

# Machine-local secrets (untracked; repopulate from 1Password via setup-secrets.sh)
[[ -r "$HOME/.config/zsh/secrets.env" ]] && source "$HOME/.config/zsh/secrets.env"
