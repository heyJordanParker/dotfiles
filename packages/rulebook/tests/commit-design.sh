#!/bin/zsh
# /write-design's script commits a design to its own branch and prints the link the review rule takes, #th_wsz4mtihbw23.
source "${0:A:h}/run-folder.zsh"
script=$HOME/dotfiles/packages/agents/skills/write-design/scripts/commit-design.sh
write() { for name in Request "Related requests" Problem Why Goal "Current state" Solution "User's perspective" UX Architecture; do printf "## $name\n$1\n"; done | sed "s/^## Problem$/&\n### Cause\n**Root cause:** x/"; printf '## Fast\n### Capabilities\nnone\n### Precedent\nx\n### API\nnone\n### Depends on\nnone\n'; for name in "Related work" Overlaps Verification "Done when" Revisions; do printf "## $name\n$1\n"; done; }
at=$(mktemp -d) && cd $at && git init -q --bare origin.git && git clone -q origin.git work 2>/dev/null && cd work
echo docs/designs/ > .gitignore && git add . && git commit -q -m "chore: start" && git push -q -u origin HEAD
mkdir -p docs/designs/fast && write one > docs/designs/fast/design.md && echo staged > other && git add other
first=$($script '#th_abcdefgh1234' docs/designs/fast/design.md); write two > docs/designs/fast/design.md; second=$($script th_abcdefgh1234 docs/designs/fast/design.md)
link='^Design: \[fast/design.md\]\(/.*docs/designs/fast/design.md\), \[revision'
echo "revision 1: $([[ $first =~ "$link 1\]\(.*/blob/[0-9a-f]{7,}/docs/designs/fast/design.md\)$" ]] && echo linked || echo "wrong: $first")"
echo "revision 2: $([[ $second =~ "$link 2\]\(.*/blob/[0-9a-f]{7,}/docs/designs/fast/design.md\)$" ]] && echo linked || echo "wrong: $second")"
echo "the branch holds: $(git --git-dir=../origin.git show designs/th_abcdefgh1234:docs/designs/fast/design.md | sed -n 2p)"
echo "the development branch holds: $(git --git-dir=../origin.git ls-tree -r --name-only $(git branch --show-current) | tr '\n' ' ')"
echo "still staged, and nothing else: $(git diff --cached --name-only | tr '\n' ' ')"
$script th_abcdefgh1234 docs/designs/fast/design.md 2>&1
mv ../origin.git ../away.git && write three > docs/designs/fast/design.md
$script th_abcdefgh1234 docs/designs/fast/design.md >out 2>&1; echo "an origin that does not answer: exit $?, $(grep -c fatal out) git error, $(grep -c '^Design:' out) link"
mv ../away.git ../origin.git; echo "once it answers: $($script th_abcdefgh1234 docs/designs/fast/design.md | grep -o 'revision 3')"
mkdir ../bin && printf '#!/bin/sh\n%s "$@" || exit\n[ "$1" != fetch ] || %s fetch -q origin HEAD\n' $commands[git] $commands[git] > ../bin/git && chmod +x ../bin/git
write four > docs/designs/fast/design.md; echo "another agent fetches in the same checkout meanwhile: $(PATH=$at/bin:$PATH $script th_abcdefgh1234 docs/designs/fast/design.md 2>&1 | grep -oE 'revision [0-9]+|rejected' | head -1)"
git fetch -q origin HEAD; mine=$(cat .git/FETCH_HEAD); write five > docs/designs/fast/design.md; $script th_abcdefgh1234 docs/designs/fast/design.md >/dev/null
echo "what another agent's pull fetched: $([[ $(cat .git/FETCH_HEAD) == $mine ]] && echo kept || echo replaced)"
held() { git --git-dir=../origin.git ls-tree -r --name-only designs/th_abcdefgh1234 -- docs/designs/fast | xargs -n1 basename | tr '\n' ' '; }
echo one > docs/designs/fast/board.md; echo "a file beside it is new: $($script th_abcdefgh1234 docs/designs/fast/design.md 2>&1 | grep -oE 'revision [0-9]+|has not changed'), holding $(held)"
echo two > docs/designs/fast/board.md; echo "only that file changed: $($script th_abcdefgh1234 docs/designs/fast/design.md 2>&1 | grep -oE 'revision [0-9]+|has not changed'), holding $(git --git-dir=../origin.git show designs/th_abcdefgh1234:docs/designs/fast/board.md 2>/dev/null)"
rm docs/designs/fast/board.md; echo "that file is deleted: $($script th_abcdefgh1234 docs/designs/fast/design.md 2>&1 | grep -oE 'revision [0-9]+|has not changed'), holding $(held)"
echo "# half a design" > docs/designs/fast/design.md; echo "a design without its sections: $($script th_abcdefgh1234 docs/designs/fast/design.md 2>&1 | grep -oE 'It has no ## Request|revision [0-9]+' | head -1)"
cd / && rm -rf $at
