#!/bin/zsh
# A test leaves no program running: rulebook starts a server for the test's folder, and cmod's server starts a terminal
# server for the test's home. Both outlive the program that started them.
tests=${0:A:h}
source "$tests/run-folder.zsh"
cat > $TMPDIR/uses-both.sh <<E2
source $tests/run-folder.zsh
source $tests/own-board.zsh
echo '# WHY' > \$TMPDIR/CLAUDE.md && rulebook check \$TMPDIR/CLAUDE.md >/dev/null 2>&1
echo "check \$(pgrep -f -- "--socket \$TMPDIR/")"
command -v hc >/dev/null || exit
# The watch prints its first line once the terminal server runs.
coproc hc events --json; read -rp line; kill %%
echo "terminal \$(hc server status | jq .pid)"
E2
zsh $TMPDIR/uses-both.sh > $TMPDIR/servers
[[ -s $TMPDIR/servers ]] || { echo "no server ran: failed"; exit 1; }
while read -r name pid; do
  if [[ $pid != <-> ]]; then echo "the $name server never ran: failed"
  elif kill -0 $pid 2>/dev/null; then echo "the $name server still runs: failed"; kill $pid
  else echo "the $name server ended with its test: passed"; fi
done < $TMPDIR/servers | tee $TMPDIR/results
! grep -q failed $TMPDIR/results
