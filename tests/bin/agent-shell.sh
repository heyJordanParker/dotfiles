#!/bin/zsh -f
# An agent's command ends when it reads an input nobody gives it, and does what it does on any other computer.
# Runs the commands that failed, in the shell Claude Code starts, with an input that stays open.
zsh_files="${0:A:h}/../../packages/zsh"
work="$(mktemp -d)"
trap 'command rm -r "$work"' EXIT
mkdir "$work/shell-snapshots" "$work/files"
snapshot="$work/shell-snapshots/snapshot-zsh-test.sh"
# Claude Code sources .zshrc in a shell nobody types in, and copies its functions and aliases into this file.
ZDOTDIR="$zsh_files" /bin/zsh -c 'source "$1" >/dev/null 2>&1; typeset -f; alias -L' zsh "$zsh_files/.zshrc" < /dev/null > "$snapshot" 2>/dev/null
print old > "$work/files/a.md"; print new > "$work/files/b.md"
touch -t 202601010000 "$work/files/a.md"

ZDOTDIR="$zsh_files" python3 - "$snapshot" "$work/files" <<'P'
import subprocess, sys
snapshot, files = sys.argv[1:]
failed = 0
def check(name, command, expected):
    global failed
    run = subprocess.Popen(["/bin/zsh", "-c", f"source {snapshot} 2>/dev/null || true && eval '{command}'"], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    try:
        run.wait(5); got = run.stdout.read().strip() + f" exit {run.returncode}"
    except subprocess.TimeoutExpired:
        run.kill(); got = "never ends"
    failed += got != expected
    print(f"{'ok' if got == expected else 'FAILED'}: {name}: {got}")
check("grep with no file", "grep -n mir $FILE", " exit 1")
check("tail with no file", "tail -3 $FILE", " exit 0")
check("the newest file", f"tail -3 $(ls -t {files}/*.md | head -1)", "new exit 0")
check("a listing", f"ls {files}", "a.md\nb.md exit 0")
check("the programs an agent names", "whence -w ls cd bun", "ls: command\ncd: builtin\nbun: command exit 0")
check("a helper named like a shortcut", "g() { print mine }; g", "mine exit 0")
check("a here-document", "cat <<E\nkept\nE", "kept exit 0")
check("a pipe", "print kept | cat", "kept exit 0")
sys.exit(failed > 0)
P
