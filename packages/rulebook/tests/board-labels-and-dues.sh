#!/bin/zsh
r() { (cd "$1" && rulebook check --command="$2" 2>&1) | grep -q "$3" && echo refused || echo passed; }
P=${PROJECTS_FOLDER:-$HOME/Developer}
echo "cmod sets owner on Jarvis's parkerlabs ask th_faocwq4vkxem: $(r $P/cmod 'cmod board label th_faocwq4vkxem owner=af4cf5be-c629-4eb3-87ce-995ba7497689' limit-board-labels-to-own-channel)"
echo "Jarvis sets owner on anyhost th_5yjazdb7xs4s: $(r $P/parkerlabs 'cmod board label th_5yjazdb7xs4s owner=af4cf5be-c629-4eb3-87ce-995ba7497689' limit-board-labels-to-own-channel)"
echo "Jarvis gives a verdict on anyhost th_5yjazdb7xs4s: $(r $P/parkerlabs 'cmod board label th_5yjazdb7xs4s verdict=accepted' limit-board-labels-to-own-channel)"
echo "due on php-sharp triage th_piinstapypmd: $(r /tmp 'cmod board label th_piinstapypmd due=2026-12-19T20:00Z' limit-board-dues-to-started-threads)"
echo "due on a create: $(r /tmp 'cmod board tasks create php-sharp "x" --label stage=triage --label due=2026-12-19T20:00Z' limit-board-dues-to-started-threads)"
echo "due with stage=build and its claim: $(r /tmp 'cmod board label th_piinstapypmd stage=build due=2026-12-19T20:00Z && cmod board tasks claim th_piinstapypmd --lease 1h' limit-board-dues-to-started-threads)"
