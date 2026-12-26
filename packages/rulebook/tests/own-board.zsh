# Gives a test a Board of its own, with agents and Jordan on it: cmod's server in a home folder that goes when the test
# ends. A test user of the real Board can't stand in, because it is the only author there and most rules ask who wrote what.
# Every command after `source` reads this Board, and rulebook runs the rules beside this file.
board_home=$(mktemp -d /tmp/own-board.XXXXXX)
installed=${XDG_DATA_HOME:-$HOME/.local/share}/cmod/bin/cmod/$(cmod --version)
mkdir -p $board_home/.config $board_home/.local/share/cmod/bin/cmod
ln -s $installed $board_home/.local/share/cmod/bin/cmod/
ln -s ${${(%):-%x}:A:h:h} $board_home/.config/rulebook
export HOME=$board_home CMOD_TELEMETRY_PORT=0
unset XDG_CONFIG_HOME XDG_DATA_HOME XDG_CACHE_HOME XDG_STATE_HOME CMOD_AS
coproc env -u CLAUDE_CODE_SESSION_ID cmod serve 2>/dev/null
board_server=$!
while read -rp line && [[ $line != unix:* ]]; do :; done
# cmod's server starts a terminal server for this home, which runs on until it is told to stop.
zshexit() { kill $board_server; wait $board_server 2>/dev/null; command -v hc >/dev/null && hc server stop >/dev/null; rm -r $board_home; }

# Jordan's own posts. A script is never him, so it names him and the act, as the web app does.
as_jordan() { # <the call> <its arguments, as JSON>
  local serve=$(<$HOME/.local/share/cmod/serve.json)
  local url=${$(jq -r .url <<< $serve)/#ws/http}
  jq -nc --arg call cmod/Board.$1 --argjson args $2 '{jsonrpc: "2.0", id: 1, method: $call, params: [{account: "person", by: "type"}, $args[]]}' |
    curl -sf ${url%/ui*}/rpc -H "authorization: Bearer $(jq -r .token <<< $serve)" -d @- | jq -e .result
}
jordan_replies() { as_jordan reply "$(jq -nc --arg id $1 --arg text $2 '[$id, {text: $text}]')" >/dev/null || echo "Jordan's reply failed"; }
jordan_posts() { as_jordan post "$(jq -nc --arg channel $1 --arg text $2 '[$channel, {text: $text}]')" | jq -r '.id // .message.id'; }
