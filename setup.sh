#!/bin/bash
set -e

REPO="heyJordanParker/dotfiles"

# Prefer the script's own directory; fall back to $HOME/dotfiles only when
# piped (no on-disk $0). Reruns from any clone location resolve to that clone.
if [ -f "${BASH_SOURCE[0]}" ] && [ -d "$(dirname "${BASH_SOURCE[0]}")/packages" ]; then
  DOTFILES_DIR="$(cd -P "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
else
  DOTFILES_DIR="$HOME/dotfiles"
fi

# The same values packages/zsh/.zshenv sets; setup.sh runs before it is linked.
case "$OSTYPE" in
  darwin*) PLATFORM=macos HOMEBREW_PREFIX=/opt/homebrew ;;
  linux*)  PLATFORM=linux HOMEBREW_PREFIX=/home/linuxbrew/.linuxbrew ;;
  *) echo "setup.sh supports macOS and Linux, not $OSTYPE." >&2; exit 1 ;;
esac
PROJECTS_FOLDER="${PROJECTS_FOLDER:-$HOME/Developer}"
REFERENCES_FOLDER="${REFERENCES_FOLDER:-$HOME/Developer/references}"
export USER="${USER:-$(id -un)}"

as_root() {
  if [ "$(id -u)" = 0 ]; then "$@"; else sudo "$@"; fi
}

# Homebrew refuses to run as root, so root runs it as the account that owns its prefix.
brew() {
  if [ "$(id -u)" = 0 ]; then
    (cd / && "$HOMEBREW_PREFIX/bin/brew" as-brew-user "$@")
  else
    "$HOMEBREW_PREFIX/bin/brew" "$@"
  fi
}

macos_bootstrap() {
  if ! xcode-select -p &>/dev/null; then
    echo "==> Installing Xcode CLI tools..."
    xcode-select --install
    echo "Press enter when done..."
    read -r </dev/tty
  fi
  if [ ! -x "$HOMEBREW_PREFIX/bin/brew" ]; then
    echo "==> Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  fi
}

linux_bootstrap() {
  echo "==> Installing Homebrew's requirements and zsh..."
  if command -v apt-get &>/dev/null; then
    as_root apt-get update -qq
    as_root env DEBIAN_FRONTEND=noninteractive apt-get install -yqq build-essential procps curl file git unzip zsh python3 >/dev/null
  elif command -v pacman &>/dev/null; then
    as_root pacman -S --needed --noconfirm base-devel procps-ng curl file git unzip zsh python >/dev/null
  else
    echo "setup.sh supports Debian, Ubuntu, and Arch Linux." >&2
    exit 1
  fi
  if [ ! -x "$HOMEBREW_PREFIX/bin/brew" ]; then
    echo "==> Installing Homebrew..."
    local installer
    installer="$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    if [ "$(id -u)" = 0 ]; then
      id linuxbrew &>/dev/null || useradd --create-home --home-dir /home/linuxbrew --shell /bin/bash linuxbrew
      (cd / && runuser -u linuxbrew -- env HOME=/home/linuxbrew USER=linuxbrew NONINTERACTIVE=1 bash -c "$installer")
    else
      NONINTERACTIVE=1 bash -c "$installer"
    fi
  fi
  if [ "$(getent passwd "$USER" | cut -d: -f7)" != /usr/bin/zsh ]; then
    echo "==> Making zsh the login shell..."
    as_root chsh -s /usr/bin/zsh "$USER"
  fi
}

install_packages() {
  eval "$("$HOMEBREW_PREFIX/bin/brew" shellenv)"
  # One file both Brewfiles fill, in /tmp so the Homebrew account can read it
  local brewfile formulae casks
  brewfile="$(mktemp /tmp/Brewfile.XXXXXX)"
  cat "$DOTFILES_DIR/Brewfile" "$DOTFILES_DIR/Brewfile.$PLATFORM" > "$brewfile"
  chmod 644 "$brewfile"
  # brew bundle passes no names, so it loads no third-party tap formula or cask
  # until it is trusted by name
  echo "==> Trusting third-party taps..."
  formulae="$(sed -nE 's/^brew "([^"]+\/[^"]+\/[^"]+)".*/\1/p' "$brewfile")"
  casks="$(sed -nE 's/^cask "([^"]+\/[^"]+\/[^"]+)".*/\1/p' "$brewfile")"
  [ -z "$formulae" ] || brew trust --formula $formulae
  [ -z "$casks" ] || brew trust --cask $casks
  echo "==> Installing brew packages..."
  brew bundle --file="$brewfile"
  rm -f "$brewfile"
}

install_tools() {
  if [ ! -d "$HOME/.oh-my-zsh" ]; then
    echo "==> Installing Oh My Zsh..."
    git clone -q --depth 1 https://github.com/ohmyzsh/ohmyzsh.git "$HOME/.oh-my-zsh"
  fi

  if [ ! -x "$HOME/.local/bin/claude" ]; then
    echo "==> Installing Claude Code..."
    curl -fsSL https://claude.ai/install.sh | bash
  fi

  if [ ! -x "$HOME/.local/bin/herdr" ]; then
    echo "==> Installing herdr..."
    curl -fsSL https://herdr.dev/install.sh | sh
  fi

  echo "==> Installing bun..."
  export BUN_INSTALL="$HOME/.bun"
  export PATH="$BUN_INSTALL/bin:$HOME/.local/bin:$PATH"
  if [ ! -x "$BUN_INSTALL/bin/bun" ]; then
    curl -fsSL https://bun.sh/install | SHELL=/bin/sh bash
  fi

  echo "==> Installing the Rust toolchain rulebook builds with..."
  # rulebook builds through rustup's stable cargo, and its releases cross-compile the
  # Linux files with cargo-zigbuild (zig comes from the Brewfile).
  export PATH="$HOMEBREW_PREFIX/opt/rustup/bin:$HOME/.cargo/bin:$PATH"
  rustup default stable >/dev/null
  rustup target add x86_64-unknown-linux-gnu aarch64-unknown-linux-gnu >/dev/null
  cargo install cargo-zigbuild --locked >/dev/null

  # After Rust, because ai-slop-lint, which checks the drafts agents write, is built with it.
  echo "==> Installing ai-slop-lint, bun global packages, and agent-browser's Chrome, and updating them daily..."
  "$DOTFILES_DIR/packages/bin/tools-autoupdate" start

  echo "==> Linking the rulebook (Prompt lint) mod..."
  for mod in rulebook; do
    if [ ! -d "$PROJECTS_FOLDER/$mod" ]; then
      git clone "https://github.com/heyJordanParker/$mod.git" "$PROJECTS_FOLDER/$mod"
    fi
    cmod link "$PROJECTS_FOLDER/$mod"
  done
}

macos_system() {
  # Lando 3 hardcodes /Applications/Docker.app, so create a stub app bundle that
  # satisfies detection without symlinking to OrbStack (symlinks trigger macOS
  # LaunchServices to activate OrbStack's window on any path access)
  [ -L /Applications/Docker.app ] && rm /Applications/Docker.app
  if [ ! -d /Applications/Docker.app ]; then
    mkdir -p /Applications/Docker.app/Contents/MacOS
    cat > /Applications/Docker.app/Contents/Info.plist << 'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleExecutable</key>
  <string>Docker</string>
  <key>CFBundleIdentifier</key>
  <string>com.docker.stub</string>
  <key>CFBundleShortVersionString</key>
  <string>4.36.0</string>
</dict>
</plist>
PLIST
  fi
  # Rewritten every run, outside the guard, because the bundle outlives the script.
  # orbctl starts the engine directly; `open -a` hands OrbStack to LaunchServices,
  # which cold-launches it in the foreground and takes focus from the frontmost app.
  printf '#!/bin/sh\nexec /Applications/OrbStack.app/Contents/MacOS/bin/orbctl start\n' > /Applications/Docker.app/Contents/MacOS/Docker
  chmod +x /Applications/Docker.app/Contents/MacOS/Docker
  # Lando resolves docker from the bundle first and PATH second; without this
  # file a thin PATH (launchd, cron, env -i) reads as "no engine" and lando
  # auto-runs `lando setup`, which installs Docker Desktop over the stub.
  mkdir -p /Applications/Docker.app/Contents/Resources/bin
  printf '#!/bin/sh\nexec /Applications/OrbStack.app/Contents/MacOS/xbin/docker "$@"\n' > /Applications/Docker.app/Contents/Resources/bin/docker
  chmod +x /Applications/Docker.app/Contents/Resources/bin/docker

  echo "==> Starting moshi (mobile terminal for agent sessions)..."
  brew services start moshi-hook
  moshi-hook host enable-ssh
}

# Docker and Tailscale run system daemons Homebrew cannot install on Linux,
# so each comes from its vendor's own installer.
linux_system() {
  if ! command -v docker &>/dev/null; then
    echo "==> Installing Docker..."
    curl -fsSL https://get.docker.com | as_root sh
  fi
  if ! command -v tailscale &>/dev/null; then
    echo "==> Installing Tailscale..."
    curl -fsSL https://tailscale.com/install.sh | as_root sh
  fi
  # agent-browser installs them only with apt, dnf, and yum. Omarchy has them from its own Chrome package.
  if [ "$(uname -m)" = x86_64 ] && command -v apt-get &>/dev/null; then
    echo "==> Installing Chrome's system libraries for agent-browser..."
    agent-browser install --with-deps
  fi
  if [ -d /run/systemd/system ]; then
    # Agents clone and build in /tmp, and systemd keeps it in memory unless this unit is masked
    echo "==> Keeping /tmp on the disk from the next start..."
    as_root systemctl mask tmp.mount
    echo "==> Starting moshi (mobile terminal for agent sessions)..."
    # Moshi writes its own version's folder into its service file, and Homebrew deletes that folder on an update
    if brew list moshi-hook &>/dev/null; then brew services start moshi-hook; else moshi-hook service install; fi
  else
    echo "==> Skipping moshi: no systemd runs here to keep moshi-hook running."
  fi
}

link_dotfiles() {
  echo "==> Linking dotfiles & syncing generated files..."
  # All repo maintenance (the stow package->target mapping, restow, and the
  # generated codex files) lives in scripts/sync.py so setup.sh and the
  # pre-commit hook share one implementation.
  # codex reads its system config from /etc/codex, the one stow target outside $HOME
  as_root install -d -o "$USER" -g "$(id -gn)" /etc/codex
  python3 "$DOTFILES_DIR/scripts/sync.py"
  git -C "$DOTFILES_DIR" config core.hooksPath scripts/git-hooks
  git -C "$DOTFILES_DIR" config hook.rulebook.event pre-commit
  git -C "$DOTFILES_DIR" config hook.rulebook.command "rulebook check --staged"
  bat cache --build >/dev/null
}

sign_in() {
  gh auth status &>/dev/null || gh auth login
  cf auth whoami &>/dev/null || cf auth login
  if moshi-hook status | grep -q '^status: *unpaired'; then
    read -rp "Moshi pairing token (iPhone app, Settings > Integrations): " moshi_token
    moshi-hook pair --token "$moshi_token"
  fi
  local secrets="$HOME/.config/zsh/secrets.env"
  [ -f "$secrets" ] && source "$secrets"
  if [ -z "${OP_SERVICE_ACCOUNT_TOKEN:-}" ]; then
    read -rsp "1Password service account token: " OP_SERVICE_ACCOUNT_TOKEN && echo
    mkdir -p "$(dirname "$secrets")"
    (umask 077 && printf "export OP_SERVICE_ACCOUNT_TOKEN='%s'\n" "$OP_SERVICE_ACCOUNT_TOKEN" >> "$secrets")
    export OP_SERVICE_ACCOUNT_TOKEN
  fi
  echo "==> Setting up secrets from 1Password..."
  op read "op://Development/TypeSafe/apiKey" | cmod secrets store rulebook jev
}

"${PLATFORM}_bootstrap"

if [ ! -d "$DOTFILES_DIR" ]; then
  echo "==> Cloning dotfiles..."
  git clone "https://github.com/$REPO.git" "$DOTFILES_DIR"
fi

echo "==> Creating the projects and references folders..."
mkdir -p "$PROJECTS_FOLDER" "$REFERENCES_FOLDER"

install_packages
# Linked before the tools, whose installers write into ~/.claude and ~/.config
link_dotfiles
install_tools
"${PLATFORM}_system"
# Sign-in reads the terminal, which a `curl | bash` run keeps off stdin
if { true </dev/tty; } 2>/dev/null; then
  sign_in </dev/tty
else
  echo "==> Skipping sign-in: no terminal. Rerun setup.sh in one to sign in."
fi

echo ""
echo "Done. Open a new terminal."
