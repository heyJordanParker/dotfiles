#!/bin/zsh
# The 01:00Z retro's Board rules, th_xsov5pyi22er: each prints refused for the command the retro hit and passed for its fix.
c() { (cd "$1" && rulebook check --command="$2" 2>&1) | grep -q "$3" && echo refused || echo passed; }
D=$HOME/dotfiles
echo "release with no move, as 19 threads hit: $(c $D 'cmod board tasks release th_abcdefgh1234' require-moves-on-board-releases)"
echo "release with stage=todo: $(c $D 'cmod board label th_abcdefgh1234 stage=todo && cmod board tasks release th_abcdefgh1234' require-moves-on-board-releases)"
echo "block on dotfiles from dotfiles, as 47 threads hit: $(c $D 'cmod board tasks block th_abcdefgh1234 "waits on th_x" --kind dotfiles' block-own-channel-kinds-on-board-blocks)"
echo "block on cmod from dotfiles: $(c $D 'cmod board tasks block th_abcdefgh1234 "waits on th_x" --kind cmod' block-own-channel-kinds-on-board-blocks)"
echo "jordan block with a restated question: $(c $D 'cmod board tasks block th_abcdefgh1234 "Ship the images design? th_wdrwmruqo5zs-bal" --kind jordan' require-questions-in-architect-blocks)"
echo "jordan block pointing at its post: $(c $D 'cmod board tasks block th_abcdefgh1234 "Your question is in th_n42pwh5ocy45-br" --kind jordan' require-questions-in-architect-blocks)"
echo "task with no stage or owner: $(c $D 'cmod board tasks create dotfiles "x"' require-stage-and-owner-on-board-tasks)"
echo "task with stage and owner: $(c $D 'cmod board tasks create dotfiles "x" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID' require-stage-and-owner-on-board-tasks)"
