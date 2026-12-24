#!/bin/zsh
# A thread's priority is one of Linear's four levels, set on a new task or changed later.
fail=0
expect() { # <wanted> <name> <command>
  got=$( (cd /tmp && rulebook check --command="$3" 2>&1) | grep -q require-board-label-keys && echo refused || echo passed)
  [ "$got" = "$1" ] && echo "ok      $2" || { echo "FAILED  $2, got $got"; fail=1; }
}
for level in urgent high medium low; do
  expect passed "a thread set to $level" "cmod board label th_3qxf7gjqsszu priority=$level"
done
expect passed "a task filed with its level" 'cmod board tasks create how-we-work "x" --label stage=triage --label priority=high --for abc'
expect passed "a level set beside a stage" 'cmod board label th_3qxf7gjqsszu stage=backlog priority=low'
expect refused "a level outside the four" 'cmod board label th_3qxf7gjqsszu priority=critical'
expect refused "a task filed with a level outside the four" 'cmod board tasks create how-we-work "x" --label stage=triage --label priority=1'
expect refused "an empty level" 'cmod board label th_3qxf7gjqsszu priority='
expect refused "a label no flow reads" 'cmod board label th_3qxf7gjqsszu importance=high'
exit $fail
