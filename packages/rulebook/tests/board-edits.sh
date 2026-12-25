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
  "by a session'"'"'s short id": "Hi @aaf8899f, look",
  "that is a post'"'"'s older id": "See @6649fe37-h4y for it",
}
for (const [form, text] of Object.entries(forms)) console.log(`a tag ${form}: ${hasMention(text) ? "counts" : "does not count"}`)
' "$lib"
# A reply that tags only Jordan keeps its latest text until he posts after it, #th_g4ixyiq6z55r.
export CMOD_BOARD=edits$$
id() { grep -oE 'th_[0-9a-z-]+' | head -1; }
e() { c "CMOD_BOARD=$CMOD_BOARD cmod board edit $1 '@[person] #report The text, corrected'"; }
t=$(cmod board post demo 'The list' | id)
report=$(cmod board reply $t '@[person] #report It stays.' | id)
open=$(cmod board reply $t '@[person] #question Does it stay?' | id)
both=$(cmod board reply $t '@[person] #question Does it stay? @[person+ag_x] look too.' | id)
quoting=$(cmod board reply $t $'@[person] #answer\n\n> Does it stay? @[person+ag_x]\n\nIt stays.' | id)
relayed=$(cmod board reply $t $'> Does it stay? @[person+ag_x]\n\nPlease answer.' | id)
echo "an answer that quotes Jordan tagging an agent, #th_k6ngomnmhbra: $(e $quoting)"
echo "a relayed quote that calls an agent: $(e $relayed)"
echo "an open question to Jordan: $(e $open)"
echo "a report to Jordan: $(e $report)"
echo "an open question that also tags an agent: $(e $both)"
env -u CLAUDE_CODE_SESSION_ID cmod board reply $t 'Yes.' >/dev/null
echo "a question he answered: $(e $open)"
echo "a report he answered: $(e $report)"
echo "an answer that quotes him, after his next post: $(e $quoting)"
echo "the first post after his answer: $(e $t)"
