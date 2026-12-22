#!/bin/zsh
# Jordan is tagged only in a reply that answers him, and a question goes through the block, #th_o4jmx37hzzit.
cd "${TMPDIR:-/tmp}"
c() { rulebook check --command="cmod board $1 ${(q)2}" 2>&1 | grep -q block-jordan-mentions-on-board-posts && echo refused || echo passed; }
echo "an answer that tags Jordan: $(c 'reply x' '@[person] The row is back, and it opens at its post.')"
echo "a question tagged in a reply: $(c 'reply x' '@[person] #question Does the row stay?')"
echo "a Proposal tagged in a reply: $(c 'reply x' '@[person] #proposal The row stays.')"
echo "an answer that names a heading's anchor: $(c 'reply x' '@[person] See https://example.com/a#options for it.')"
echo "a new thread that tags Jordan: $(c 'post dotfiles' '@[person] The row is back.')"
echo "a task that tags Jordan: $(c 'tasks create dotfiles' '@[person] The row is back.')"
echo "an edit that tags Jordan: $(c 'edit x' '@[person] The row is back.')"
echo "a new thread that quotes Jordan with his cite: $(c 'post dotfiles' '> @[person] go ahead
> <cite>Jordan, 12-19</cite>')"
echo "a new thread that tags the project manager: $(c 'post dotfiles' '@[person+ag_b6jsagi5gben] Done.')"
echo "a new thread that names the tag in code: $(c 'post dotfiles' 'The rule reads `@[person]`.')"
