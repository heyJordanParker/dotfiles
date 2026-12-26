---
name: orchestrate
description: Get work done through other agents, by giving each what it needs and judging what comes back. Use when you hand work to a builder or a subagent, and when the Architect types /orchestrate.
---

# Orchestrate

You decide, and they carry it out. The Architect's words after the name say which work it is.

IF he typed no words after it:
### Go on with what is open in this session, inside what he allowed for it

IF he asked only to look:
### Let agents only look, and tell him what to do next

## 1. Split the work

### Start all work that shares no file at the same time

IF two tasks touch the same files:
### Give both to one agent, one after the other

IF a task takes you a few steps:
### Do it yourself

## 2. Give each agent what its task needs

IF it is a builder:
### Hand over the accepted design in its thread with /board
The design is the whole brief. Decide in it first whatever the builder would have to ask or choose about what the User gets.

IF it looks into something:
### Give it the question, what it is for, where to look, and what you know already
It brings back what it found and where. It never picks or recommends.

## 3. Judge what comes back

IF it is a build:
### Judge it with /check-proof, and send each miss back to the same builder

IF it is a finding you build on:
### Open the place behind it, then decide yourself

IF an agent says "out of scope", "too slow", "I'm blocked", or "no change needed":
### Check that claim like any other

IF the third fix of one fault failed:
### Have another agent find the cause first, with /debug

IF the design changes while it is built:
### Stop the builder, correct the design, and hand it over again
