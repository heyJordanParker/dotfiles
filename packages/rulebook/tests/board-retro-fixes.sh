#!/bin/zsh
# The 01:00Z retro's Board rules, th_xsov5pyi22er: each prints refused for the command the retro hit and passed for its fix.
c() { (cd "$1" && rulebook check --command="$2" 2>&1) | grep -q "$3" && echo refused || echo passed; }
D=$HOME/dotfiles
echo "task with no stage: $(c $D 'cmod board tasks create dotfiles "x"' require-stage-on-board-tasks)"
echo "task with a stage, whose starter owns it: $(c $D 'cmod board tasks create dotfiles "x" --label stage=triage --label priority=high' require-stage-on-board-tasks)"
