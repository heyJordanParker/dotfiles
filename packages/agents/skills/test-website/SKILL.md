---
name: test-website
description: Run a website and screenshot it through headless agent-browser, without a window ever reaching the Architect's screen. Use when proving a change to a web page, and when a verify Skill drives one.
---

# Test website

- The Architect works on this screen while Agents test, so a browser window that appears or takes focus interrupts the Architect.
- `agent-browser skills get core` prints every agent-browser command. This Skill holds the run around it.
- A Mac app or a terminal program goes through /test-app.

## 1. Start the site on a port this run owns

### Start the dev server on a free port, and keep its process id
Template:
  port=$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1])')
  <the repository's dev command, on $port> & server=$!
A site already running belongs to the Architect or another Agent. Drive it only when the task names it.

## 2. Drive it headless

### Run agent-browser in a session this run names, with Chrome's files in your thread's temporary folder
Chrome on a Mac leaves out `TMPDIR` and often leaves its folder behind. It does not start when the folder `MAC_CHROMIUM_TMPDIR` names is missing.
Template:
  export MAC_CHROMIUM_TMPDIR=/tmp/<your thread's id>; mkdir -p "$MAC_CHROMIUM_TMPDIR"
  agent-browser --session <run-name> open "http://127.0.0.1:$port/<route>"
  agent-browser --session <run-name> screenshot <evidence dir>/<step>.png
  agent-browser --session <run-name> close
Use `ardia browse` only for a site that needs the Architect's logins.
Never: `--headed`, or a browser opened with `open <url>`.

IF agent-browser reports an action done and the site never received it:
### Fix the robot error once, here
1. Prove where the action went: an in-page listener for `pointerdown`, `click`, and `submit`, and `document.elementFromPoint` at the press point.
2. Run `agent-browser upgrade` and run the action again.
3. When the latest release still loses it, fix it in this Skill, with a check in `checks/<name>/run.sh` that fails on the error before the fix and passes after it.
A project's Skill keeps only its product's steps. Never: a robot workaround in a project's Skill.

## 3. Stop what this run started

### Stop the server by its process id, and show its port is free
Template:
  kill "$server"
  lsof -nP -iTCP:"$port" -sTCP:LISTEN || echo "port $port free"
A port still listening is a leftover. Find the child process that holds it, and stop it.
