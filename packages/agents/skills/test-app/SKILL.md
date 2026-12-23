---
name: test-app
description: Run a Mac app or a terminal program, Claude Code included, and screenshot it without a window ever reaching the Architect's screen or taking focus. Use when proving a change to a Mac app, a CLI, a TUI, or a Claude Code plugin, and when a verify Skill drives one.
---

# Test app

- The Architect works on this screen while Agents test, so a window that appears or takes focus interrupts the Architect.
- A test leaves the displays as they are: it adds none, removes none, and changes no mode, color, or arrangement, because each change turns the monitor off and on.
- Peekaboo captures a hidden window through ScreenCaptureKit, and tuistory runs a terminal program in a pseudo-terminal inside its own daemon. Neither shows a window.
- A web page or an Electron app goes through /test-website.

## 1. Capture a Mac app

IF `peekaboo permissions` prints `Screen Recording (Required): Not Granted`:
### Report BLOCKED with the grant, and capture nothing
A capture without the grant opens the macOS permission dialog on the Architect's screen. The grant is System Settings > Privacy & Security > Screen & System Audio Recording, for the terminal app that runs the Agent.

IF `pgrep -x <App>` finds the app already running:
### Report BLOCKED, and leave that copy alone
That copy is the Architect's, with the Architect's work in it, and it may not be the build under test.
Example: `BLOCKED: Calculator is already running; captured nothing`

### Launch hidden, capture by process id, and quit by that process id
Template:
  open -g -j -a <App name or path to the .app>
  pid=$(pgrep -nx <App>)
  peekaboo see --pid "$pid" --window-index 0 --no-elements -o <evidence dir>/<step>.png
  kill "$pid"
- `-g` keeps the app in the background and `-j` launches it hidden.
- `peekaboo see --app` refuses a hidden window. `--pid` with `--window-index 0` captures it.
- `kill` by process id quits only this run's copy, even when the Architect opens the app during the run.
- A `see` that finds no window yet runs again once.
Never: `screencapture`, `peekaboo app launch`, `open` without `-g -j`, or `osascript -e 'quit app'`, which quits every copy by name.

## 2. Capture a terminal program

### Run it in a tuistory session this run names, and close that session
Template:
  tuistory launch "<command>" -s <run-name> --cwd <folder> --cols 140 --rows 40 --background
  tuistory wait -s <run-name> "<text the ready screen shows>" --timeout 30000
  tuistory type -s <run-name> "<text>"
  tuistory press -s <run-name> enter
  tuistory wait-idle -s <run-name>
  tuistory screenshot -s <run-name> -o <evidence dir>/<step>.png
  tuistory close -s <run-name>
- `wait` matches literal text.
- `tuistory snapshot -s <run-name> --trim` prints the screen as text for a check that needs no image.
- Claude Code launches as `claude`. Its banner, prompt box, and status line with each plugin's widgets render in the screenshot.
