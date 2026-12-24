#!/bin/bash
# A copy of dotfiles takes each pushed commit and keeps its own edits. Run: bash tests/bin/dotfiles-autoupdate.sh
set -euo pipefail
script="$(cd "$(dirname "$0")/../.." && pwd)/packages/bin/tools-autoupdate"
root="$(mktemp -d /tmp/dotfiles-autoupdate.XXXXXX)"
trap 'rm -r "$root"' EXIT
export HOME="$root/home" GIT_CONFIG_GLOBAL="$root/gitconfig"
mkdir -p "$HOME/.local/bin"
git config --global user.name test; git config --global user.email test@example.com; git config --global init.defaultBranch master
cat > "$HOME/.local/bin/cmod" <<END2
#!/bin/bash
if [ "\$2" = list ]; then echo '[{"id": "other", "agentType": "cto"}, {"id": "owner", "agentType": "dotfiles-orchestrator"}]'
else printf '%s\n' "\$*" >> "$root/sent"; fi
END2
chmod +x "$HOME/.local/bin/cmod"

git init -q "$root/main"; cd "$root/main"
mkdir -p packages/bin scripts
cp "$script" packages/bin/tools-autoupdate
echo "open('$root/synced', 'a').write('x')" > scripts/sync.py
printf 'one\ntwo\nthree\nfour\nfive\n' > settings.json
echo old > hook.py
git add -A; git commit -qm first
git clone -q "$root/main" "$root/copy"

failed=0
check() { if [ "$2" = "$3" ]; then echo "ok      $1"; else echo "FAILED  $1: '$2' is not '$3'"; failed=1; fi; }
run() { "$root/copy/packages/bin/tools-autoupdate" dotfiles >/dev/null 2>&1 || true; }
push() { git -C "$root/main" commit -qam "$1"; }
cd "$root/copy"

run; run
check "one commit is linked once" "$(cat "$root/synced")" x

sed -i.bak 's/five/five mine/' settings.json; rm settings.json.bak; echo mine > untracked
sed -i.bak 's/one/one new/' "$root/main/settings.json"; echo new > "$root/main/hook.py"; push second
run
check "a pushed commit reaches the copy" "$(cat hook.py)" new
check "an edit in a file the commit changed stays" "$(tr '\n' , < settings.json)" "one new,two,three,four,five mine,"
check "an untracked file stays" "$(cat untracked)" mine
check "the links are made again" "$(cat "$root/synced")" xx

sed -i.bak 's/five/five theirs/' "$root/main/settings.json"; echo newer > "$root/main/hook.py"; push third
run
check "a conflict changes nothing" "$(cat hook.py) $(tail -1 settings.json)" "new five mine"
check "a first conflict tells nobody" "$(cat "$root/sent" 2>/dev/null || true)" ""
touch -t 202001010000 "$HOME/.local/state/dotfiles-autoupdate/stuck"
run; run
check "after an hour the orchestrator hears of it once" "$(grep -c '^sessions send owner' "$root/sent")" 1
check "the message names the file" "$(grep -c '^settings.json$' "$root/sent")" 1

sed -i.bak 's/five mine/five/' settings.json
run
check "once the conflict is gone the copy goes on" "$(cat hook.py)" newer
check "and a later one is told again" "$(ls "$HOME/.local/state/dotfiles-autoupdate")" linked

echo 'raise SystemExit("no stow")' > "$root/main/scripts/sync.py"; push fourth
run; run
check "a failed link is tried again" "$(ls "$HOME/.local/state/dotfiles-autoupdate" | tr '\n' ' ')" "linked stuck "
exit $failed
