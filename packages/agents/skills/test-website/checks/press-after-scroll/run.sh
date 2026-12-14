#!/bin/bash
# Fails when agent-browser's click on a button below the fold, pressed while focus sits in a
# cross-site card frame under the press point, never reaches the page. agent-browser 0.43.0 lost
# that press, which Dent's walk read as a dead Complete Purchase button.
# Usage: run.sh [agent-browser binary]
set -u
ab="${1:-agent-browser}"
here="$(cd "$(dirname "$0")" && pwd)"
session="press-after-scroll-$$"
ports="$(mktemp -u)"
mkfifo "$ports"
python3 "$here/serve.py" > "$ports" & server=$!
trap '"$ab" --session "$session" close >/dev/null 2>&1; kill "$server" 2>/dev/null; rm -f "$ports"' EXIT
exec 3<"$ports"
read -r page card <&3

b() { "$ab" --session "$session" "$@"; }
b set viewport 390 844 >/dev/null
b open "http://localhost:$page/index.html?$card" >/dev/null
b eval "document.getElementById('card').scrollIntoView({block:'center',behavior:'instant'})" >/dev/null
y=$(b eval "Math.round(document.getElementById('card').getBoundingClientRect().top+100)" | tr -dc 0-9)
b mouse move 195 "$y" >/dev/null && b mouse down >/dev/null && b mouse up >/dev/null
b keyboard type 123 >/dev/null
before=$(b eval "JSON.stringify({buttonTop:Math.round(document.getElementById('buy').getBoundingClientRect().top),cardHeight:document.getElementById('card').offsetHeight,underPointer:document.elementFromPoint(195,422).id,focus:document.activeElement.id})" | tr -d '\\"')
b click "#buy" >/dev/null
pressed=$(b eval "window.__pressed" | tr -dc 0-9)

echo "$("$ab" --version): before the press $before, presses that reached the page: ${pressed:-0}"
[ "${pressed:-0}" = 1 ] || { echo "FAIL: the click reported done, and the page received no press"; exit 1; }
echo "PASS"
