#!/bin/bash

window_id=$1

# Get list of pane IDs for the window
panes=$(tmux list-panes -t "$window_id" -F "#{pane_id}")

while read -r pane_id; do
  # Check if zsh is waiting (inactive window prompt)
  if [ -f "/tmp/zsh-waiting-${pane_id}" ]; then
    echo "*"
    exit 0
  fi
done <<< "$panes"

echo ""
