#!/bin/bash

window_id=$1

# Get list of pane IDs for the window
panes=$(tmux list-panes -t "$window_id" -F "#{pane_id}")

while read -r pane_id; do
  /bin/rm -f "/tmp/zsh-waiting-${pane_id}"
done <<< "$panes"
