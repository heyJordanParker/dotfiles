#!/usr/bin/env zsh
# A Board post that says code lands is refused, in its argument, in a file it reads, and in a heredoc that writes the file.
cd "${TMPDIR:-/tmp}"
r() { rulebook check --command="$1" 2>&1 | grep -q require-literal-verbs && echo refused || echo passed }
echo 'The role files land today.' > landing-post.txt
echo "a reply: $(r 'cmod board reply x "The role files land today."')"
echo "a reply that reads a file: $(r "cmod board reply x \"\$(cat $PWD/landing-post.txt)\"")"
echo "a reply that reads a heredoc: $(r $'cat > /tmp/none.txt <<\'EOF\'\nIt landed.\nEOF\ncmod board reply x "$(cat /tmp/none.txt)"')"
echo "a quote of Jordan: $(r $'cmod board reply x "> which lands on the development branch\nIt says pushed now."')"
echo "a plain reply: $(r 'cmod board reply x "The role files are pushed."')"
echo "a search for the word: $(r 'git grep -w lands')"
rm landing-post.txt
