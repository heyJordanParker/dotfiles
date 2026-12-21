#!/bin/zsh
# A post that woke its reader keeps its text, #th_fghq4gwl3fom. Both source posts open with an @mention, and th_exfqymg2bhht-2glbpj names no one.
cd "${TMPDIR:-/tmp}"
c() { rulebook check --command="$1" 2>&1 | grep -q block-edits-of-board-handoffs && echo refused || echo passed; }
echo "editing Dent's Round 2 design: $(c 'cmod board edit th_kxtryz7vg65s-2ge5pj "Round 2 design, fixed"')"
echo "editing totalrecall's design: $(c 'cmod board edit th_wiwu4i4e445m-2g7jpj "The program, fixed"')"
echo "editing a post with no mention: $(c 'cmod board edit th_exfqymg2bhht-2glbpj "Built v6 in a2bbcfd on master."')"
