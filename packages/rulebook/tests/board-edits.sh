#!/bin/zsh
# A reply that woke its reader keeps its text, #th_fghq4gwl3fom, and a thread's first post stays editable whoever it tags, #th_dlztek32hipf. Both source posts open with an @mention, and th_exfqymg2bhht-2glbpj names no one.
lib="${0:A:h}/../lib/board.ts"
cd "${TMPDIR:-/tmp}"
c() { rulebook check --command="$1" 2>&1 | grep -q block-edits-of-board-handoffs && echo refused || echo passed; }
echo "editing Dent's Round 2 design: $(c 'cmod board edit th_kxtryz7vg65s-2ge5pj "Round 2 design, fixed"')"
echo "editing totalrecall's design: $(c 'cmod board edit th_wiwu4i4e445m-2g7jpj "The program, fixed"')"
echo "editing a first post that tags cmod: $(c 'cmod board edit th_nawk7qoa27fj "The triage lines, with the design link"')"
echo "editing a post with no mention: $(c 'cmod board edit th_exfqymg2bhht-2glbpj "Built v6 in a2bbcfd on master."')"
echo "editing a post whose only tag is in a code block, #th_wqt4qei6rmkf: $(c 'cmod board edit th_wqt4qei6rmkf "The report, with its design link"')"
# The Board delivers a tag in the text, a quote, or an indented block, and never one in a fenced block or a code span.
bun -e '
const { hasMention } = await import(process.argv[1])
const forms = {
  "in the text": "Hi @[person+ag_x] there",
  "in a quote": "> Hi @[person+ag_x]",
  "in an indented block": "Text\n\n    @[person+ag_x]",
  "in a fenced code block": "Text\n```\n@[person+ag_x]\n```\nmore",
  "in a code span": "Text `@[person+ag_x]` more",
}
for (const [form, text] of Object.entries(forms)) console.log(`a tag ${form}: ${hasMention(text) ? "counts" : "does not count"}`)
' "$lib"
