---
name: test-website
description: Run a website and screenshot it through headless agent-browser, without a window ever reaching the Architect's screen. Use when proving a change to a web page, and when a verify Skill drives one.
---

# Test website

- The Architect works on this screen while Agents test, so a browser window that appears or takes focus interrupts the Architect.
- The agent-browser Skill holds every agent-browser command. This Skill holds the run around it.
- A Mac app or a terminal program goes through /test-app.

## 1. Start the site on a port this run owns

### Start the dev server on a free port, and keep its process id
Template:
  port=$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1])')
  <the repository's dev command, on $port> & server=$!
A site already running belongs to the Architect or another Agent. Drive it only when the task names it.

## 2. Drive it headless

### Run agent-browser in a session this run names
Template:
  agent-browser --session <run-name> open "http://127.0.0.1:$port/<route>"
  agent-browser --session <run-name> screenshot <evidence dir>/<step>.png
  agent-browser --session <run-name> close
Use `ardia browse` only for a site that needs the Architect's logins.
Never: `--headed`, or a browser opened with `open <url>`.

## 3. Stop what this run started

### Stop the server by its process id, and show its port is free
Template:
  kill "$server"
  lsof -nP -iTCP:"$port" -sTCP:LISTEN || echo "port $port free"
A port still listening is a leftover. Find the child process that holds it, and stop it.
Never: `pkill` or `killall` by name, which stops other Agents' servers.

## 4. Look at every screenshot

Open each PNG and check that it shows the state your claim names. /prove judges the Evidence.
