#!/bin/zsh
# A thread moves to review only when its first post links the design's file and its revision.
B=(--board designcheck)
r() { rulebook check --command="cmod board --board designcheck label $1 stage=review" 2>&1 | grep -q require-design-links-on-review && echo refused || echo passed; }
new() { cmod board $B tasks create designcheck "$1" --json | jq -r .task.id; }
link='Design: [first-post/design.md](/Users/jordan/dotfiles/docs/designs/first-post/design.md)'
echo "no link: $(r $(new 'A design'))"
echo "a file path in place of the link: $(r $(new 'Design: docs/designs/first-post/design.md, revision 1 at c0a5d1d'))"
echo "a link with no commit: $(r $(new $link))"
echo "the link and its revision: $(r $(new "$link, [revision 1](https://github.com/a/b/blob/c0a5d1d/docs/designs/first-post/design.md)"))"
echo "a revision with its raw commit: $(r $(new "$link, revision 1 at c0a5d1d"))"
reply=$(new 'A design') && cmod board $B reply $reply "$link, [revision 1](https://github.com/a/b/blob/c0a5d1d/docs/designs/first-post/design.md)" >/dev/null
echo "the link in a reply alone: $(r $reply)"
