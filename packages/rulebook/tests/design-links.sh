#!/bin/zsh
# A thread moves to review only when its first post links the Plan's file, its revision, and its commit.
B=(--board plancheck)
r() { rulebook check --command="cmod board --board plancheck label $1 stage=review" 2>&1 | grep -q require-plan-links-on-review && echo refused || echo passed; }
new() { cmod board $B tasks create plancheck "$1" --json | jq -r .task.id; }
link='Plan: [first-post.md](/Users/jordan/dotfiles/docs/plans/first-post.md)'
echo "no link: $(r $(new 'A design'))"
echo "a file path in place of the link: $(r $(new 'Plan: docs/plans/first-post.md, revision 1 at c0a5d1d'))"
echo "a link with no commit: $(r $(new $link))"
echo "the link, its revision, and its commit: $(r $(new "$link, revision 1 at c0a5d1d"))"
reply=$(new 'A design') && cmod board $B reply $reply "$link, revision 1 at c0a5d1d" >/dev/null
echo "the link in a reply alone: $(r $reply)"
