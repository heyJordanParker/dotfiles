#!/bin/zsh
# /write-plan's script commits a Plan to its own branch and prints the link the review rule takes, #th_wsz4mtihbw23.
script=$HOME/dotfiles/packages/agents/skills/write-plan/scripts/commit-plan.sh
at=$(mktemp -d) && cd $at && git init -q --bare origin.git && git clone -q origin.git work 2>/dev/null && cd work
echo docs/plans/ > .gitignore && git add . && git commit -q -m "chore: start" && git push -q -u origin HEAD
mkdir -p docs/plans && echo one > docs/plans/fast.md && echo staged > other && git add other
first=$($script '#th_abcdefgh1234' docs/plans/fast.md); echo two > docs/plans/fast.md; second=$($script th_abcdefgh1234 docs/plans/fast.md)
link='^Plan: \[fast.md\]\(/.*docs/plans/fast.md\), revision'
echo "revision 1: $([[ $first =~ "$link 1 at [0-9a-f]{7,}$" ]] && echo linked || echo "wrong: $first")"
echo "revision 2: $([[ $second =~ "$link 2 at [0-9a-f]{7,}$" ]] && echo linked || echo "wrong: $second")"
echo "the branch holds: $(git --git-dir=../origin.git show plan/th_abcdefgh1234:docs/plans/fast.md)"
echo "the development branch holds: $(git --git-dir=../origin.git ls-tree -r --name-only $(git branch --show-current) | tr '\n' ' ')"
echo "still staged, and nothing else: $(git diff --cached --name-only | tr '\n' ' ')"
$script th_abcdefgh1234 docs/plans/fast.md 2>&1
mv ../origin.git ../away.git && echo three > docs/plans/fast.md
$script th_abcdefgh1234 docs/plans/fast.md >out 2>&1; echo "an origin that does not answer: exit $?, $(grep -c fatal out) git error, $(grep -c '^Plan:' out) link"
mv ../away.git ../origin.git; echo "once it answers: $($script th_abcdefgh1234 docs/plans/fast.md | grep -o 'revision 3')"
