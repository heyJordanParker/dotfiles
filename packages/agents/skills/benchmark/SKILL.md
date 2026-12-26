---
name: benchmark
description: Find what limits the speed of slow work, with Brendan Gregg's benchmarking checklist. Use from /optimize, and before reporting a speed number or changing threads, workers, or hardware.
---

# Benchmark

## 1. Time each stage of the real workload: its work, plus its waits

### Count the work in processor seconds
Run `bash -c 'time -p <command>'`, and add `user` and `sys`. The sum covers every program the command started, on all cores. `real` also counts the other programs on the computer.

IF `real` is far above that sum:
### Look at what runs in between with `sample <process id>`, before you call it a wait
A program at work there means that `time` lost its share. On macOS that happens when its parent is killed, such as a test browser, or replaces itself with `exec`, as a shell does for the last command of `bash -c`. Let the parent end by itself after its programs, or add what `ps -o time= -p <ids>` shows for each just before.

### Add each wait in clock seconds
Find each with `sample <process id>`, or `strace` on Linux: a sleep, a lock, a server, a model. Leave out only the wait for a processor.

IF a wait for a server on this computer holds other programs' work too:
### Measure the call on a server that only this run uses
Add the server's processor seconds in place of the wait. Until you did, the clock seconds count.

## 2. Answer Gregg's checklist for the slowest stage

- Why not double?
- Was it tuned?
- Did it break limits?
- Did it error?
- Does it reproduce?
- Does it matter?
- Did it even happen?

### Name the limiter from a measurement
"Why not double?" is answered by a profile or a counter, never by reading the code.

## 3. Report the median, the range, the run count, the work, each wait, and the limiter
Example: "66 seconds: 61 of work, and 5 in a sleep in the checkout test."
Never: the computer's load as the reason for a number.
