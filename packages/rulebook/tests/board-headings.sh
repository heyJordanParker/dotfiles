#!/bin/zsh
# The heading Jordan could not read in th_nymvatfw4quj, revision 4: refused as posted, passed once it names the system.
r() { rulebook check --command="cmod board $1 ${(q)2}" 2>&1 | grep -q block-paths-in-board-headings && echo refused || echo passed; }
echo "the heading as posted: $(r 'edit th_x' 'Title

## Modules, in `sharp/mago` and `ext/sharp` <mark>Updated</mark>

Text')"
echo "the system named, its folders under it: $(r 'edit th_x' "Title

## PHP#'s dependency injection

The compiler in \`sharp/mago\` checks it.")"
echo "a time zone in a heading: $(r 'reply th_x' '## Flow numbers, 07:00 (Europe/Sofia)')"
echo "a heading inside a code block: $(r 'reply th_x' 'Text
```md
## `a/b`
```')"
