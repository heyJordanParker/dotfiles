#!/bin/zsh
# A thread moves to review only when its first post links the design's file and its revision.
source "${0:A:h}/own-board.zsh"
r() { rulebook check --command="cmod board label $1 stage=review" 2>&1 | grep -q require-design-links-on-review && echo refused || echo passed; }
new() { cmod board tasks create designcheck "$1" --json | jq -r .task.id; }
link='Design: [first-post/design.md](/Users/jordan/dotfiles/docs/designs/first-post/design.md)'
echo "no link: $(r $(new 'A design'))"
echo "a file path in place of the link: $(r $(new 'Design: docs/designs/first-post/design.md, revision 1 at c0a5d1d'))"
echo "a link with no commit: $(r $(new $link))"
echo "the link and its revision: $(r $(new "$link, [revision 1](https://github.com/a/b/blob/c0a5d1d/docs/designs/first-post/design.md)"))"
echo "a revision with its raw commit: $(r $(new "$link, revision 1 at c0a5d1d"))"
reply=$(new 'A design') && cmod board reply $reply "$link, [revision 1](https://github.com/a/b/blob/c0a5d1d/docs/designs/first-post/design.md)" >/dev/null
echo "the link in a reply alone: $(r $reply)"

me=11111111-1111-4111-8111-111111111111 other=22222222-2222-4222-8222-222222222222
revision="$link, [revision 1](https://github.com/a/b/blob/c0a5d1d/docs/designs/first-post/design.md)"
cause='**Root cause:** we decided to share one port.'
b() { rulebook check --command="cmod board label $1 stage=build" 2>&1 | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
asked() { local id=$(jordan_posts designcheck 'Make the total right'); cmod board label $id stage=design priority=high >/dev/null; cmod board tasks create $id --for $me >/dev/null; echo $id; }
says() { CLAUDE_CODE_SESSION_ID=$1 cmod board reply $2 "$3" >/dev/null; }
CLAUDE_CODE_SESSION_ID=$me cmod board post designcheck 'Hello' >/dev/null # the Board gives a session its agent id with its first post
his=$(asked)
echo "a thread Jordan started, with no reply: $(r $his), its build $(b $his)"
says $other $his "$revision"$'\n'"$cause"
echo "the lines in another agent's reply: $(r $his), its build $(b $his)"
says $me $his "$revision"$'\n'"$cause"
echo "the lines in its Owner's first reply: $(r $his), its build $(b $his)"
late=$(asked); says $me $late 'I found it.'; says $me $late "$revision"$'\n'"$cause"
echo "the lines in its Owner's second reply: $(r $late), its build $(b $late)"
