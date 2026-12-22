#!/bin/zsh
# The 01:00Z retro's Board rules, th_xsov5pyi22er: each prints refused for the command the retro hit and passed for its fix.
c() { (cd "$1" && rulebook check --command="$2" 2>&1) | grep -q "$3" && echo refused || echo passed; }
D=$HOME/dotfiles
echo "block on dotfiles from dotfiles, as 47 threads hit: $(c $D 'cmod board tasks block th_abcdefgh1234 "waits on th_x" --kind dotfiles' block-own-channel-kinds-on-board-blocks)"
echo "block on cmod from dotfiles: $(c $D 'cmod board tasks block th_abcdefgh1234 "waits on th_x" --kind cmod' block-own-channel-kinds-on-board-blocks)"
echo "jordan block with a restated question: $(c $D 'cmod board tasks block th_abcdefgh1234 "Ship the images design? th_wdrwmruqo5zs-bal" --kind jordan' require-questions-in-architect-blocks)"
echo "jordan block pointing at its post: $(c $D 'cmod board tasks block th_abcdefgh1234 "Your question is in th_n42pwh5ocy45-br" --kind jordan' require-questions-in-architect-blocks)"
echo "task with no stage: $(c $D 'cmod board tasks create dotfiles "x"' require-stage-on-board-tasks)"
echo "task with a stage, whose starter owns it: $(c $D 'cmod board tasks create dotfiles "x" --label stage=triage' require-stage-on-board-tasks)"
for by in '--by jordan' '--by-check "true"' '"waits on th_x"'; do echo "a block with $by: $(c $D "cmod board tasks block th_abcdefgh1234 $by" require-kinds-on-board-blocks)"; done
