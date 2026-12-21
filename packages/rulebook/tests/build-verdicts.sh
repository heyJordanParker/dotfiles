#!/bin/zsh
# Moving a thread to build passes only from a Plan Jarvis accepted after its latest Plan, or after Jordan answered it.
r() { (cd /tmp && rulebook check --command="$1" 2>&1) | grep -q require-accepted-verdicts-on-board-builds && echo refused || echo passed; }
for thread in th_byokqh67xmol th_7qgfmba4nj4q th_tjel3u2ojqvt th_ea3v5vzsmhd2 th_wiwu4i4e445m th_jcln227zw3fc; do
  echo "stage=build on $thread: $(r "cmod board label $thread stage=build && cmod board tasks claim $thread --lease 1h")"
done
echo "a task filed at build: $(r 'cmod board tasks create dotfiles "x" --label stage=build')"
echo "stage=verify on th_byokqh67xmol: $(r 'cmod board label th_byokqh67xmol stage=verify')"
echo "unblock and stage=build on th_ea3v5vzsmhd2: $(r 'cmod board tasks unblock th_ea3v5vzsmhd2 && cmod board label th_ea3v5vzsmhd2 stage=build && cmod board tasks claim th_ea3v5vzsmhd2 --lease 1h')"
echo "stage=build on th_rgrf4ulygkhi, which Jarvis filed and accepted: $(r 'cmod board label th_rgrf4ulygkhi stage=build')"
