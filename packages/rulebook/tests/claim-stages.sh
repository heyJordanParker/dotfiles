#!/bin/zsh
# A claimed thread says its work has started, #th_ahw2afwpu2qf-46jzpj.
export CMOD_BOARD=claims$$
cd "${TMPDIR:-/tmp}"
t=$(cmod board tasks create demo 'A list' --label stage=triage | grep -oE 'th_[a-z0-9]+' | head -1)
c() { rulebook check --command="CMOD_BOARD=$CMOD_BOARD $1" 2>&1 | grep -q require-started-stages-on-claims && echo refused || echo passed; }
echo "a claim at triage: $(c "cmod board tasks claim $t --lease 1h")"
echo "a claim that labels its stage: $(c "cmod board label $t stage=build && cmod board tasks claim $t --lease 1h")"
cmod board label $t stage=design >/dev/null
echo "a claim renewed at design: $(c "cmod board tasks claim $t --lease 1h")"
