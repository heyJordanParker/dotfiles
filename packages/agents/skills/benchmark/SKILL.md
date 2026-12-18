---
name: benchmark
description: Find what limits the speed of slow work, with Brendan Gregg's benchmarking checklist. Use when work runs slow, and before reporting a speed number or changing threads, workers, or hardware.
---

# Benchmark

## 1. Time each stage of the real workload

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

## 3. Report the median, the range, the run count, and the limiter
Browser app edit test, reverted by the next commit.