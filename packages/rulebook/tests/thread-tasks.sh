#!/bin/zsh
# A post becomes a task once its thread carries a stage and a priority, #th_dq7whkdkcgvv. The Board refuses labels on that command.
export CMOD_BOARD=threads$$
cd ~/dotfiles
bare=$(cmod board post dotfiles 'A request' | grep -oE 'th_[a-z0-9]+' | head -1)
half=$(cmod board post dotfiles 'A request' --label stage=triage | grep -oE 'th_[a-z0-9]+' | head -1)
full=$(cmod board post dotfiles 'A request' --label stage=triage --label priority=medium | grep -oE 'th_[a-z0-9]+' | head -1)
failed=0
c() { # <wanted> <name> <command> [<rule>]
  local got=passed
  rulebook check --command="$3" 2>&1 | grep -q "${4:-require-stage-on-board-tasks}" && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || { echo "FAILED  $2, got $got"; failed=1; }
}
B="CMOD_BOARD=$CMOD_BOARD cmod board"
own=limit-board-filing-to-own-channel
c passed "a labeled thread made a task" "$B tasks create $full --for abc"
c passed "a labeled thread named with its #" "$B tasks create '#$full' --for abc"
c passed "a labeled thread in a variable" "t=$full; $B tasks create \$t --for abc"
c passed "a thread labeled in the same command" "$B label $bare stage=triage priority=medium && $B tasks create $bare --for abc"
c refused "a thread with no labels" "$B tasks create $bare --for abc"
c refused "a thread with a stage alone" "$B tasks create $half --for abc"
c refused "a thread whose labels the Board would refuse" "$B tasks create $bare --label stage=triage --label priority=medium"
c refused "a thread while another one is labeled" "$B label $half priority=low && $B tasks create $bare --for abc"
c refused "a new task with no labels" "$B tasks create dotfiles 'x' --for abc"
c passed "a thread in a variable, in any channel" "t=$full; $B tasks create \$t --for abc" $own
c passed "a thread named with its #, in any channel" "$B tasks create '#$full' --for abc" $own
c refused "another project's channel in a variable" "t=dent; $B tasks create \$t 'x' --label stage=triage --label priority=low" $own
c passed "the own channel in a variable" "t=dotfiles; $B tasks create \$t 'x' --label stage=triage --label priority=low" $own
exit $failed
