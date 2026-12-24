---
name: test-app
description: Run a Mac app or a terminal program, Claude Code included, and screenshot it without a window ever reaching the Architect's screen or taking focus. Use when proving a change to a Mac app, a CLI, a TUI, or a Claude Code plugin, and when a verify Skill drives one.
---

# Test app

- The Architect works on his Mac while Agents test, so a window that appears or takes focus there interrupts the Architect.
- A Mac app opens on the Mac Studio, `Jordans-Mac-Studio`, on that Mac's own desktop. A terminal program runs on any computer, because tuistory runs it in a pseudo-terminal inside its own daemon and shows no window.
- A test leaves the displays as they are: it adds none, removes none, and changes no mode, color, or arrangement, because each change turns the monitor off and on.
- A web page or an Electron app goes through /test-website.

## 1. Capture a Mac app

IF your session runs on another computer than the Mac Studio:
### Hand the work on the app's screen to a session on the Mac Studio
That session changes the code, opens the app, looks, and corrects, all on one computer. It works in the project's own checkout there, so push what it builds on first.
Template:
  cmod sessions start "<the brief, and what each picture has to show>" --device Jordans-Mac-Studio --cwd <the project's folder there>
Its answer reaches you as a message. Every picture it opened is in its messages, and this saves them beside your Evidence, so you look at each one yourself:
  cmod sessions read messages <session> --json | jq -r '.[] | .images[]?.data' | while read -r data; do
    n=$((n+1)); base64 -d <<< "$data" > <evidence dir>/$n.png; done
Never: the app opened on the Architect's Mac, also hidden or for one picture, because an app can come to the front before anything hides it.

### Open a copy of your own, capture it by process id, and quit it by that process id
Template:
  open -n -g -a <App name or path to the .app> --env HOME=<a folder of this run>
  pid=$(pgrep -nx <App>)
  <the app's own screenshot command, or: peekaboo see --pid "$pid" --window-index 0 --no-elements -o <evidence dir>/<step>.png>
  kill "$pid"
- `-n` opens a new copy beside one that already runs, and `-g` keeps it behind the window in front.
- `open` hands the app your terminal's environment. Unset each variable that leads to a copy already running or to the Architect's own folders, `XDG_*` included, so the test never joins his app.
- An app with a screenshot command of its own needs no permission from macOS, so use that command first.
- The Mac Studio's screen is locked most of the time, and an app's window draws behind the lock.
- A capture can hold the frame before your change, so take a second one and compare them.
- `kill` by process id quits only this run's copy. A program the app started in the background goes on, so stop that one too, by its own stop command or its process id.
Never: `screencapture`, `peekaboo app launch`, or `osascript -e 'quit app'`, which quits every copy by name.

IF the app has no screenshot command, and `peekaboo permissions` prints `Screen Recording (Required): Not Granted`:
### Report BLOCKED with the grant, and capture nothing
A capture without the grant opens a macOS permission dialog. The grant is System Settings > Privacy & Security > Screen & System Audio Recording, for the terminal app that runs the Agent.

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
