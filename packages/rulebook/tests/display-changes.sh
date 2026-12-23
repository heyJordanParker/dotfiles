#!/bin/zsh
# No test or tool changes a display, because the monitor of the person at the Mac goes black, #th_pzwohdwxk3y2.
dir=$(mktemp -d /tmp/display-changes.XXXX); cd $dir
f() { print -r -- "$2" > $1; rulebook check $1 2>&1 | grep -q block-display-changes && echo refused || echo passed; }
c() { rulebook check --command="$1" 2>&1 | grep -q block-display-changes && echo refused || echo passed; }
echo "Objective-C that adds a virtual display: $(f a.m 'CGVirtualDisplay *display = [[CGVirtualDisplay alloc] initWithDescriptor:d];')"
echo "Swift that switches a display's mode: $(f a.swift 'CGDisplaySetDisplayMode(CGMainDisplayID(), mode, nil)')"
echo "a test that reads the main display's size: $(f a.ts 'const size = CGDisplayBounds(CGMainDisplayID())')"
echo "a command that writes such a file: $(c $'cat > /tmp/d.m <<\'X\'\n[[CGVirtualDisplay alloc] init];\nX')"
echo "a command that moves a display: $(c 'displayplacer "id:1 res:1920x1080"')"
echo "a search for the name: $(c 'git grep -l CGVirtualDisplay')"
rm -r $dir
