#!/bin/bash
# `bun test <file>` in a person's terminal reports what the test did. Run: bash tests/bin/bun-test.sh
set -euo pipefail
zshrc="$(cd "$(dirname "$0")/../.." && pwd)/packages/zsh/.zshrc"
root="$(mktemp -d /tmp/bun-test.XXXXXX)"
trap 'rm -r "$root"' EXIT
sed -n '/^bun() {/,/^}/p' "$zshrc" > "$root/bun.zsh"
mkdir "$root/plain" "$root/scripted"
echo '{}' > "$root/plain/package.json"
echo '{"scripts": {"test": "echo ran the script"}}' > "$root/scripted/package.json"
printf 'import {test, expect} from "bun:test";\ntest("one is two", () => expect(1).toBe(2));\n' > "$root/plain/x.test.ts"

failed=0
check() { if [[ "$2" == *"$3"* ]]; then echo "ok      $1"; else echo "FAILED  $1: '$2' does not hold '$3'"; failed=1; fi; }
run() { (cd "$root/$1"; zsh -fc 'source "$1"; bun test ./x.test.ts; echo "exit $?"' zsh "$root/bun.zsh" 2>&1); }

plain="$(run plain)"
check "a failing test is reported" "$plain" "1 fail"
check "a failing test exits 1" "$plain" "exit 1"
check "a project's own test script runs" "$(run scripted)" "ran the script"
exit $failed
