#!/bin/zsh
# A thread is shaped before it is designed, and shape is a started stage, by Jordan's 12-17 process, #th_fofq46d3ajoe.
source "${0:A:h}/own-board.zsh"
cd $(mktemp -d)
new() { cmod board tasks create demo "$1" --label stage=triage --label priority=low | grep -oE 'th_[a-z0-9]+' | head -1; }
c() {
  local got=passed
  rulebook check --command="$3" 2>&1 | grep -q "$4" && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || { echo "FAILED  $2, got $got"; failed=1; }
}
failed=0
S=require-board-stages
t=$(new 'A list')
c passed "a move to shape" "cmod board label $t stage=shape" $S
c refused "a move to design that skipped shape" "cmod board label $t stage=design" $S
c refused "a task filed at design" "cmod board tasks create demo 'x' --label stage=design --label priority=low" $S
c refused "a stage outside the eight" "cmod board label $t stage=done" $S
cmod board label $t stage=shape >/dev/null
c passed "a move to design from shape" "cmod board label $t stage=design" $S
cmod board label $t stage=design >/dev/null; cmod board label $t stage=review >/dev/null
c passed "a move back to design after review" "cmod board label $t stage=design" $S
c refused "a claim at shape with no due" "cmod board label $t stage=shape && cmod board tasks claim $t" require-stages-and-dues-on-claims
c passed "a claim that sets shape and its due" "cmod board label $t stage=shape due=2026-12-24T20:00Z && cmod board tasks claim $t" require-stages-and-dues-on-claims
exit $failed
