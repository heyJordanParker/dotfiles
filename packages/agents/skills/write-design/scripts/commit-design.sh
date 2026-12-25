#!/bin/sh
# Commits a design.md, with the other Markdown files of its folder, to the branch designs/<thread id>, pushes it, and prints the line that links it in the thread's first post.
# It leaves your checkout's branch and staged files as they are.
set -eu
[ $# -eq 2 ] || { echo "usage: commit-design.sh <thread id> <design.md>" >&2; exit 2; }
thread=${1#\#}
name=$(basename "$2")
folder=$(cd "$(dirname "$2")" && pwd)
cd "$folder"
design=$(basename "$folder")
files=":(glob)*.md"
[ "$name" != design.md ] || rulebook check --skip=agentic "$folder/$name" >&2
branch=designs/$thread
pushed=$(git ls-remote origin "refs/heads/$branch")
if [ -n "$pushed" ]; then
  git fetch -q --no-write-fetch-head origin "refs/heads/$branch"
  parent=${pushed%%[!0-9a-f]*}
  revision=$(($(git rev-list --count "$parent" -- "$files") + 1))
else
  parent=$(git rev-parse '@{upstream}' 2>/dev/null || git rev-parse origin/HEAD)
  revision=1
fi
index=$(mktemp -d)
trap 'rm -rf "$index"' EXIT
export GIT_INDEX_FILE="$index/index"
git read-tree "$parent"
git add -f -A -- "$files"
tree=$(git write-tree)
[ "$tree" != "$(git rev-parse "$parent^{tree}")" ] || { echo "$design has not changed since $(git rev-parse --short "$parent")." >&2; exit 1; }
commit=$(git commit-tree "$tree" -p "$parent" -m "docs: the design of $design, revision $revision")
git push -q origin "$commit:refs/heads/$branch"
page=$(git remote get-url origin | sed -E 's#^git@([^:]+):#https://\1/#; s#^ssh://git@#https://#; s#\.git$##')
echo "Design: [$design/$name]($folder/$name), [revision $revision]($page/blob/$(git rev-parse --short "$commit")/$(git rev-parse --show-prefix)$name)"
