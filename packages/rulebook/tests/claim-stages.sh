#!/bin/zsh
# A claimed thread says its work has started and when it is to be done, #th_ahw2afwpu2qf-46jzpj and #th_j3xcx7q7lnid.
export CMOD_BOARD=claims$$
cd "${TMPDIR:-/tmp}"
t=$(cmod board tasks create demo 'A list' --label stage=triage --label priority=low | grep -oE 'th_[a-z0-9]+' | head -1)
c() {
  local got=passed
  rulebook check --command="CMOD_BOARD=$CMOD_BOARD $3" 2>&1 | grep -q require-stages-and-dues-on-claims && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || { echo "FAILED  $2, got $got"; failed=1; }
}
failed=0
D=due=2026-12-24T20:00Z
c refused "a claim at triage" "cmod board tasks claim $t"
c refused "a claim that labels only its stage" "cmod board label $t stage=build && cmod board tasks claim $t"
c refused "a claim at triage that sets only its due" "cmod board label $t $D && cmod board tasks claim $t"
c passed "a claim that sets its stage and its due" "cmod board label $t stage=build $D && cmod board tasks claim $t"
cmod board label $t stage=design >/dev/null
c refused "a claim at design with no due" "cmod board tasks claim $t"
c passed "a claim at design that sets its due" "cmod board label $t $D && cmod board tasks claim $t"
cmod board label $t $D >/dev/null
c passed "a claim renewed at design with its due" "cmod board tasks claim $t"
exit $failed
