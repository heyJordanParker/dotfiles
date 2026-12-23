#!/bin/zsh
# Jordan is reached only by a reply that tags him, an answer or a question, #th_ocqx5rh5di6l.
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
echo "options tagged in a reply: $(c 'reply x' '@[person] #options A or B?')"
echo "an edit of a reply that asks: $(c 'edit th_abc-1f2' '@[person] #question Does the row stay now?')"
echo "an edit of a reply that only answers: $(c 'edit th_abc-1f2' '@[person] #answer It stays.')"
echo "an edit that asks from the first post: $(c 'edit th_abc' '@[person] #proposal The row stays.')"
echo "a new thread that asks: $(c 'post dotfiles' '@[person] #question Does the row stay?')"
b() { rulebook check --command="cmod board tasks $1" 2>&1 | grep -q block-jordan-mentions-on-board-posts && echo refused || echo passed; }
echo "a block on Jordan: $(b 'block th_abc --by jordan')"
echo "a block on the person: $(b 'block th_abc --by=person')"
echo "a task blocked by Jordan: $(b 'create dotfiles "x" --label stage=triage --blocked-by jordan')"
echo "a block on a thread: $(b 'block th_abc --by th_def')"
echo "a block on a session: $(b 'block th_abc --by d784a290-3900-4af1-9c53-adf42b208f67')"
echo "a block on a check: $(b 'block th_abc --by-check "gh run view 1"')"
