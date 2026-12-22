#!/bin/zsh
# /write-design's script commits a design to its own branch and prints the link the review rule takes, #th_wsz4mtihbw23.
script=$HOME/dotfiles/packages/agents/skills/write-design/scripts/commit-design.sh
at=$(mktemp -d) && cd $at && git init -q --bare origin.git && git clone -q origin.git work 2>/dev/null && cd work
echo docs/designs/ > .gitignore && git add . && git commit -q -m "chore: start" && git push -q -u origin HEAD
mkdir -p docs/designs/fast && echo one > docs/designs/fast/design.md && echo staged > other && git add other
first=$($script '#th_abcdefgh1234' docs/designs/fast/design.md); echo two > docs/designs/fast/design.md; second=$($script th_abcdefgh1234 docs/designs/fast/design.md)
link='^Design: \[fast/design.md\]\(/.*docs/designs/fast/design.md\), \[revision'
echo "revision 1: $([[ $first =~ "$link 1\]\(.*/blob/[0-9a-f]{7,}/docs/designs/fast/design.md\)$" ]] && echo linked || echo "wrong: $first")"
echo "revision 2: $([[ $second =~ "$link 2\]\(.*/blob/[0-9a-f]{7,}/docs/designs/fast/design.md\)$" ]] && echo linked || echo "wrong: $second")"
echo "the branch holds: $(git --git-dir=../origin.git show designs/th_abcdefgh1234:docs/designs/fast/design.md)"
echo "the development branch holds: $(git --git-dir=../origin.git ls-tree -r --name-only $(git branch --show-current) | tr '\n' ' ')"
echo "still staged, and nothing else: $(git diff --cached --name-only | tr '\n' ' ')"
$script th_abcdefgh1234 docs/designs/fast/design.md 2>&1
mv ../origin.git ../away.git && echo three > docs/designs/fast/design.md
$script th_abcdefgh1234 docs/designs/fast/design.md >out 2>&1; echo "an origin that does not answer: exit $?, $(grep -c fatal out) git error, $(grep -c '^Design:' out) link"
mv ../away.git ../origin.git; echo "once it answers: $($script th_abcdefgh1234 docs/designs/fast/design.md | grep -o 'revision 3')"
