#!/bin/zsh
# The tree of box characters Jordan could not read in th_3enwzp6khelx, and the forms the browser app draws.
source "${0:A:h}/run-folder.zsh"
failed=0
expect() {
  local got=passed
  rulebook check --command="$3" 2>&1 | grep -q block-box-drawings-on-the-board && got=refused
  if [[ $got == $1 ]]; then echo "ok      $2"; else echo "FAILED  $2, got $got"; failed=1; fi
}
tree='The system:

```diff
  rulebook/
  ├── serve.ts
+ └── one-process.ts  <- shared by every project
```'
expect refused "a reply with a tree in a diff block" "cmod board reply th_x ${(qq)tree}"
expect refused "a new post with that tree" "cmod board post dotfiles ${(qq)tree}"
expect refused "an edit with that tree" "cmod board edit th_x ${(qq)tree}"
expect refused "a task with that tree" "cmod board tasks create dotfiles ${(qq)tree} --label stage=triage"
expect refused "a box drawn outside a code block" "cmod board reply th_x '┌────┐
│ app │'"
draft=$(mktemp -d)
print -r -- "$tree" > $draft/post.md
expect refused "a reply whose text is a file with that tree" "cmod board reply th_x \"\$(cat $draft/post.md)\""
expect refused "that file named by a variable" "f=$draft/post.md; cmod board reply th_x \"\$(cat \$f)\""
expect refused "a file the same command writes" "f=/tmp/none-\$(date +%s).md
cat > \$f <<'END'
$tree
END
cmod board reply th_x \"\$(cat \$f)\""
expect passed "a tree the same command writes into another file" "cat > /tmp/none-msg <<'END'
$tree
END
cmod board reply th_x 'The commit is ready.'"
rm -r $draft
expect passed "the same tree as a nested list" "cmod board reply th_x '- rulebook
  - serve.ts
  - one-process.ts, shared by every project'"
expect passed "a mermaid drawing" "cmod board reply th_x 'Flow:
\`\`\`mermaid title=\"One process\"
flowchart TB
  a[\"project\"] -->|asks| b[\"process\"]
\`\`\`'"
expect passed "a quote that holds a box character" "cmod board reply th_x '> why is there a ├ here
It is gone.'"
expect passed "a box character named in a code span" "cmod board reply th_x 'The rule refuses \`├\` in a post.'"
expect passed "a commit message with its file tree" "git commit -m 'fix: a post draws its tree

├── a.ts'"
exit $failed
