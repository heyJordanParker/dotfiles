#!/bin/sh
# Commits a Plan to the branch plan/<thread id>, pushes it, and prints the line that links it in the thread's first post.
# It leaves your checkout's branch and staged files as they are.
set -eu
[ $# -eq 2 ] || { echo "usage: commit-plan.sh <thread id> <plan file>" >&2; exit 2; }
thread=${1#\#}
name=$(basename "$2")
folder=$(cd "$(dirname "$2")" && pwd)
cd "$folder"
root=$(git rev-parse --show-toplevel)
branch=plan/$thread
pushed=$(git ls-remote origin "refs/heads/$branch")
if [ -n "$pushed" ]; then
  git fetch -q origin "refs/heads/$branch"
  parent=$(git rev-parse FETCH_HEAD)
  revision=$(($(git rev-list --count "$parent" -- "$folder/$name") + 1))
else
  parent=$(git rev-parse '@{upstream}' 2>/dev/null || git rev-parse origin/HEAD)
  revision=1
fi
index=$(mktemp -d)
trap 'rm -rf "$index"' EXIT
export GIT_INDEX_FILE="$index/index"
git read-tree "$parent"
git -C "$root" add -f "$folder/$name"
tree=$(git write-tree)
[ "$tree" != "$(git rev-parse "$parent^{tree}")" ] || { echo "$name has not changed since $(git rev-parse --short "$parent")." >&2; exit 1; }
commit=$(git commit-tree "$tree" -p "$parent" -m "docs: ${name%.md}, revision $revision")
git push -q origin "$commit:refs/heads/$branch"
echo "Plan: [$name]($folder/$name), revision $revision at $(git rev-parse --short "$commit")"
