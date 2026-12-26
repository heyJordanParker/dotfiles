#!/bin/zsh
# A test with a Board of its own leaves no program running: cmod's server starts a terminal server for the test's home.
tests=${0:A:h}
source "$tests/run-folder.zsh"
command -v hc >/dev/null || { echo "a computer without hc starts no terminal server: passed"; exit; }
# The watch prints its first line once the terminal server runs, and cmod's server has started one by then or finds this one.
cat > $TMPDIR/uses-a-board.sh <<E2
source $tests/own-board.zsh
coproc hc events --json; read -rp line; kill %%
hc server status | jq .pid
E2
pid=$(zsh $TMPDIR/uses-a-board.sh)
[[ $pid == <-> ]] || { echo "no terminal server ran: failed"; exit 1; }
if kill -0 $pid 2>/dev/null; then echo "its terminal server still runs: failed"; kill $pid; exit 1; fi
echo "its terminal server ended with it: passed"
