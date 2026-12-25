# --- SYSTEM LIMITS ---
ulimit -n 65536

typeset -U fpath
fpath=(${fpath:#($ZSH|$HOME/.cache/zinit|$HOME/.local/share/zinit)/*})

# --- ZINIT (Plugin Manager) ---
# Load BEFORE OMZ so completions are in fpath when OMZ runs compinit
source "$HOMEBREW_PREFIX/opt/zinit/zinit.zsh"
zinit light zsh-users/zsh-completions
zinit light zsh-users/zsh-autosuggestions
zinit light Aloxaf/fzf-tab

# --- OH-MY-ZSH ---
ZSH_THEME="robbyrussell"
plugins=(git)
# updates without asking, so a shell an agent or anyhost starts never stops at "Would you like to update? [Y/n]"
zstyle ':omz:update' mode auto
# root on Linux runs Homebrew as the linuxbrew account, whose completion folders the audit rejects
[[ -O $HOMEBREW_PREFIX ]] || ZSH_DISABLE_COMPFIX=true

source $ZSH/oh-my-zsh.sh
unsetopt share_history

# Completion styles
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Za-z}'
zstyle ':completion:*' list-colors "${(s.:.)LS_COLORS}"
zstyle ':completion:*' menu no
zstyle ':fzf-tab:complete:cd:*' fzf-preview 'ls --color $realpath'
zstyle ':fzf-tab:complete:__zoxide_z:*' fzf-preview 'ls --color $realpath'

# --- KEY BINDINGS & UI ---
bindkey '^?' backward-delete-char
bindkey '^[^?' backward-kill-word
bindkey "\e[1;3D" backward-word
bindkey "\e[1;3C" forward-word
bindkey "^[[1;9D" beginning-of-line
bindkey "^[[1;9C" end-of-line
echo -ne '\e[6 q' # Cursor shape

# --- TOOLS & INTEGRATIONS ---
# Starship
eval "$(starship init zsh)"

# FZF
eval "$(fzf --zsh)"

# Zoxide (smart cd) overrides `cd` with directory-frecency jumping.
# Lives in .zshrc (not .zprofile) because terminal multiplexers spawn non-login shells.
eval "$(zoxide init --cmd cd zsh)"
if [[ -n "$CLAUDE_CODE_ENTRYPOINT" ]]; then
    cd() { __zoxide_z "$@" 2>/dev/null; }
fi

# Atuin (history)
eval "$(atuin init zsh --disable-up-arrow)"
_zsh_autosuggest_strategy_atuin() {
    suggestion=$(ATUIN_QUERY="$1" atuin search --cmd-only --limit 1 --search-mode prefix 2>/dev/null)
}
ZSH_AUTOSUGGEST_STRATEGY=(atuin history completion)

# --- ALIASES ---
# Given no path, eza reads paths from any stdin that is not a terminal, and an agent's open stdin never ends.
unalias ls 2>/dev/null
function ls {
  local arg
  for arg; do [[ $arg != -* ]] && { eza -1l --icons=always --hyperlink --group-directories-first "$@"; return }; done
  eza -1l --icons=always --hyperlink --group-directories-first "$@" .
}
alias copy='pbcopy'
alias reload='source ~/.zshrc'
alias vim='nvim'
alias nvim-lazy='NVIM_APPNAME=nvim-lazy nvim'
alias nvim-astro='NVIM_APPNAME=nvim-astro nvim'
alias nvim-chad='NVIM_APPNAME=nvim-chad nvim'
# A resumed session keeps the agent it has, and naming one here would replace it. A subcommand such as mcp takes no agent.
unalias cld 2>/dev/null
function cld {
  case "$1" in accept-program|attach|auth|auto-mode|doctor|gateway|import|install|logs|mcp|plugin|plugins|purge|respawn|rm|setup-token|stop|kill|ultrareview|update|upgrade) claude "$@"; return;; esac
  if (( ${@[(I)(--resume|--resume=*|-r|--continue|-c|--agent|--agent=*)]} )); then claude "$@"
  else claude "$@" --agent cto; fi
}
alias cldcopy="CLAUDE_CONFIG_DIR=$HOME/.claude/profiles/copywriter claude --mcp-config $HOME/.claude/profiles/copywriter/.mcp.json --strict-mcp-config"
alias python='python3'
alias pip='pip3'
f() { find . -iname "*$1*" }
# `bun test` runs the project's own `test` script when it has one, and bun's command otherwise.
# `bun run test` without that script runs /bin/test, which prints nothing and passes.
bun() {
    case "$1" in
        test|build|deploy|publish|login)
            [[ "$(command bun pm pkg get "scripts.$1" 2>/dev/null)" == \"* ]] && set -- run "$@" ;;
    esac
    command bun "$@"
}

# --- THE FAST VIM POPUP ---

v() {
    local cmd=""

    # 1. Build the command string
    if [ $# -eq 0 ]; then
        # No args: Just open
        :
    elif [ "$1" = "." ]; then
        # "v ." -> Change dir to current, open file explorer
        cmd="<C-\><C-n>:cd $(pwd)<CR>:e .<CR>"
    else
        # "v file" -> Open files
        cmd="<C-\><C-n>"
        for file in "$@"; do
            # ${file:A} is Zsh native absolute path (Instant)
            cmd+=":drop ${file:A}<CR>"
        done
    fi

    # 2. Open nvim. tmux-nvim starts the server if needed, then runs the command.
    if [ -n "$TMUX" ]; then
        tmux display-popup -d '#{pane_current_path}' -xC -yC -w 80% -h 80% \
            -E "$HOME/.local/bin/tmux-nvim" "$cmd"
    else
        "$HOME/.local/bin/tmux-nvim" "$cmd"
    fi
}

# Load local secrets last
[[ -f ~/.zshrc.local ]] && source ~/.zshrc.local

# Completions (bun, npm, etc.)
source ~/.zsh_completions.zsh

# Waiting Indicator Hooks
precmd() {
  if [ -n "$TMUX" ]; then
    is_active=$(tmux display-message -t "$TMUX_PANE" -p '#{window_active}' 2>/dev/null)
    if [ "$is_active" = "0" ]; then
       touch "/tmp/zsh-waiting-${TMUX_PANE}"
    fi
  fi
}

preexec() {
  if [ -n "$TMUX" ]; then
    /bin/rm -f "/tmp/zsh-waiting-${TMUX_PANE}"
  fi
}

claude-mem() { bun "$HOME/.claude/plugins/marketplaces/thedotmack/plugin/scripts/worker-service.cjs" "$@"; }

export PATH="$HOME/.local/bin:$PATH"
