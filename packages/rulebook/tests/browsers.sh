#!/bin/bash
# The browser rule reads what a command runs, and never the text the command only writes.
# Run it from any folder: bash packages/rulebook/tests/browsers.sh
cd "$(dirname "$0")/../../.." || exit 1
failed=0

expect() { # expect <refused|passes> <what the case shows> <command>
  local got=passes
  rulebook check --command="$3" </dev/null 2>&1 | grep -q 'limit-browsers-to-agent-browser-and-ardia' && got=refused
  if [ "$got" = "$1" ]; then echo "ok      $1: $2"; else echo "FAILED  $1, got $got: $2"; failed=1; fi
}

expect passes 'a document with an apostrophe and "knowledge"' 'cat > note.md <<END
> knowledge about each check
the developer'"'"'s browser check
END'
expect passes 'the same document, before a line the shell cannot read' 'cat > note.md <<END
> knowledge about how long each check takes
the developer'"'"'s check
END
sed "s/a/b/;s/it'"'"'s/x/" note.md | grep "don'"'"'t'
expect passes '"knowledge" in a line the shell cannot read' 'echo knowledge "don'"'"'t'
expect passes 'agent-browser' 'agent-browser open https://example.com'
expect refused 'a browser started inside a document' 'cat > note.md <<END
the developer'"'"'s check $(google-chrome --headless https://example.com)
END'
expect refused 'a browser started after a document' 'cat > note.md <<END
the developer'"'"'s check
END
google-chrome --headless https://example.com'
expect refused 'a browser in a line the shell cannot read' 'google-chrome "https://example.com'
expect refused 'Edge in a line the shell cannot read' 'microsoft-edge "https://example.com'
expect refused 'a script that launches a browser' 'node <<END
const { chromium } = require("playwright"); chromium.launch()
END'
expect refused 'a browser in a document a shell runs' 'bash <<END
google-chrome --headless https://example.com
END'
expect refused 'a browser in a document another computer runs' "ssh devbox bash <<'END'
google-chrome --headless https://example.com
END"
expect passes 'a document after a quoted <<END, with a delimiter END begins with' "printf 'cat <<END'
cat > note.md <<'E'
the \`edge\` cases
E"
expect passes 'a Python script that edits code which launches a browser, and then starts git' "python3 - <<'EOF'
import subprocess
s = open('plain.ts').read()
s = s.replace(\"import type { Page } from 'playwright'\", \"import type { CDPSession, Page } from 'playwright'\") # the file's own line
s = s.replace('chromium.launch()', 'chromium.launch({ headless: true })')
open('plain.ts', 'w').write(s)
subprocess.run(['git', 'diff', '--stat'])
EOF"
expect passes 'the same edit, as an argument' "python3 -c \"s = open('a.ts').read().replace('from playwright', 'from puppeteer')\" a.ts"
expect refused 'a Python script that launches a browser' "python3 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch()
EOF"
expect refused 'a Python script that launches a browser, as an argument' "python3 -c 'from selenium import webdriver; webdriver.Chrome()' now"
expect refused 'a Python script that starts a browser as a program' "python3 - <<'EOF'
import subprocess
chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
subprocess.Popen([chrome, '--headless'])
EOF"
expect refused 'a Python script that has node launch a browser' "python3 - <<'EOF'
import os
os.system('node -e \"require(\\\"playwright\\\").chromium.launch()\"')
EOF"
exit $failed
