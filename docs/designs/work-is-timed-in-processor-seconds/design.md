# Agents time their work in processor seconds, and nobody blames a busy Mac

## Request

Jordan, 2026-12-26:

> I want to time everything in processor seconds, not clock seconds. In all proejcts.

A processor second is one second in which one core runs the program's own code. It counts no other program. The shared Skills that tell agents to time work name this unit, and /benchmark says how to read it.

> Get all agents to see where they time various things in actual seconds (particularly for development feedback) & get them to traige & start threads for approval on how to fix those.
> (this models rust or whatever)

Each project lists its own places in its own task. This design gives them the one way to time.

> I do NOT want to hear any more excuses that "the mac is overloaded". Shit should be fast & not accumulate. When agents use that excuse, they skip any performance work or half-ass it.

No shared instruction accepts the load as a reason, toward Jordan or toward another agent.

> oh, and I will review anything from Dent and php#; you review the rest & finish it without bothering me (just report after)

Jarvis reviews this design, and Jordan reads the report once it is finished.

## Related requests

> CAPPED AT 90 FUCKING SECONDS
> <cite>Jordan, 2026-12-23, on test suites</cite>

The number stays, and its unit becomes the processor second.

## Problem

Jordan can't tell slow software from a busy Mac, because a clock second counts every other program that ran in it. Agents then blame the load, and the slow work stays.

One fixed calculation ran 11 times on his Mac on 26 December, under a load average of about 265. By the clock it took 2.17 to 6.01 seconds. It took 0.18 to 0.21 processor seconds each time.

The Hook tests of dotfiles, 80 of them, took 27 seconds by the clock in the same hour, and 1.5 processor seconds.

### Cause

1. Agents report clock seconds, because /create-verification asks for "the wall-clock seconds" of every suite and check, and each project's verify Skill comes from it.
2. /optimize and /benchmark give limits and an order to time each stage, and name no unit, so an agent reads the clock.

**Root cause:** the shared Skills chose the clock as the unit of speed. On a computer that many agents share, that number holds everyone's work.
**Also causes:** `collaboration.md` forbids the load as a reason only toward Jordan, so agents still give it to each other.
**Proof:** the same work, timed both ways on the same busy Mac, changed almost threefold by the clock and stayed within 0.03 seconds by the processor.
**Decided by:** dotfiles

## Why

A slow number then always means slow software, so it gets fixed.

## Goal

none

## Current state

An agent runs its suite, reads clock seconds, and explains a high number with the load.

## Solution

/benchmark holds the one way to time: processor seconds, with each wait named beside them. Every other shared instruction that names a time uses that unit, and none accepts the load as a reason.

## User's perspective

Jordan reads a number that is the same on a busy Mac and on an idle one. He keeps his limits. A wait, such as a lock or a sleep, no longer hides in the number, because it stands beside it by name.

A suite that spreads its work over eight cores no longer looks eight times faster than it is, so some suites under 90 seconds today will be past the limit.

## UX

An agent finishes a change to a suite. Its Proof says "61 processor seconds, before 74. It waits on no lock, server, or sleep."

UX.md: none

## Architecture

```diff title="Where an agent learns how to time its work"
 /create-verification, /prove, /write-design
-  "wall-clock seconds", "the time"
+  processor seconds, and each wait
   /optimize                <- the limits, now in processor seconds
     /benchmark             <- how to time
-      "Time each stage"
+      `time -p`, user plus sys, a server's share, each wait
 rules/collaboration.md
-  never give Jordan the load as the reason
+  never give anyone the load as the reason
```

**The fault in today's Architecture:** five instructions name a time, and none says how it is measured.

**What places each boundary:** /optimize owns how fast is fast enough, and /benchmark how it is measured.

**What was run:** `bash -c 'time -p <command>'` counts the programs a command starts, also two at once: 0.40 for two runs of 0.20. It shows 0.00 for `rulebook check`, whose work is done by a server that already runs. So /benchmark adds that server's share.

**What it costs:** nothing is run more often. `time -p` is part of bash.

**No check is added:** nothing refuses an agent that reports clock seconds.

**The five questions**
1. Yes, `time` as POSIX defines it, with `user` and `sys`.
2. Yes.
3. It needs the processor time of the run, and the name of each wait. Both are read from the run.
4. Yes.
5. Yes, one way to time, in /benchmark.

**Decisions:** one is added, `0021-work-is-timed-in-processor-seconds.md`:

> # Work is timed in processor seconds
>
> Many agents share one computer, so a clock second also counts the work of the others. Every speed number and every limit on one is in processor seconds, added over all cores, with each wait named beside it. Rejected: clock seconds, which change with the load, and a second number by the clock next to the first, which brings the load back as an excuse.

## The shared agents, Skills, and roles, `packages/agents`

### Capabilities

```diff
 - A person can write a role once for every agent that holds it.
 - An agent can hold several roles.
 - An agent can keep its instructions for a whole session.
 - An agent can estimate when its work is done.
 - A person can see what a Proposal gives them and what is theirs to decide.
 - An agent can see which step of the work comes next.
 - An agent can pick up a thread somebody left.
 - A person or an agent can settle an open question by trying it.
 - An agent can ask another project for work.
 - A person can open anything a Board post names.
 - A person can read on the Board what their agents chose to tell them.
 - An agent can answer a person.
 - A person or an agent can see who works on a thread now.
 - An orchestrator can see which thread comes next.
 - An orchestrator can hand one builder several small threads at once.
 - A builder can test and push several small threads in one run.
 - A person can judge one Problem at a time.
 - A person can judge a design from its file alone.
 - A person can go from a design to the work and the Capabilities it touches.
 - A person can see in a design which system makes each decision.
 - A person can keep what they typed or made in everything an agent designs.
 - A person can see which thread a commit belongs to.
 - A person can follow a thread by its main replies.
 - A person can read one answer to each post they write.
 - An agent can keep working while something else is not ready.
 - A person can see why a thread stopped, and who moves it on.
-- An agent can learn from the whole test suite in 90 seconds, and from a check by hand in 2 minutes.
+- An agent can learn from the whole test suite in 90 processor seconds, and from a check by hand in 2 processor minutes.
 - A person can keep working at their Mac while agents test.
 - An agent can find the decision that causes a Problem, and prove it, before it plans a fix.
 - A person can read in a thread why its Problem happened, and what else has the same cause.
 - A person can read in a task's thread what slowed its builder down.
 - A person can have a builder's complaint fixed by answering it.
 - An orchestrator can know that a design holds on real records before its review.
 - An orchestrator can know that a design works in the programs it relies on before its review.
 - An agent can have a broken check fixed.
 - A person can see how they will do a thing before a UX change is made.
 - An agent can tell a fix that changed nothing.
 - A person can approve every UX change before it is built.
 - A person can have replaced code deleted without being asked.
 - A person can read a Goal in their own words.
 - A person can read a whole report in one post.
 - A person can see in a report how a system fits together.
 - An agent can find which of its instructions caused a mistake.
 - An agent can follow a Prompt without knowing the correction behind it.
 - An agent can follow a step without opening the other Skills it names.
 - A person can read each topic of an answer in one place.
 - A person can understand a reply from the reply alone.
 - A person can review the whole API of a system before it is built.
 - A person can see every day what slows a project down, and decide what is done about it.
 - A person can read what they can do with a system.
 - An agent can ask a person a question.
 - A person can trust that every row in Activity needs their eyes.
 - A person can ask how something will be done, and get the change itself.
 - A person can tell work that is done, approved, and proposed apart by its verb.
 - A person can order work once and see it started.
 - A person can have what they asked for done before what an agent found, when both are equally important.
 - A person can see how important a task is before anyone starts it.
 - A person can change how important a task is, and the agents follow it.
 - A person can judge work on something slow or weak by how far off it is.
 - A person can work with an agent the way they work with a professional who does that job.
 - An agent can keep working without a call for news that needs nothing from it.
 - A person can ask for something once, and get that.
 - A person can refuse something, and have it taken out of every product that has it.
 - A person can ask a question or correct an agent, and get only the answer or the corrected reply.
 - A person can decide how a project is built once, and have every later design build within it.
 - An agent can work from only its project's part of a request.
 - An agent can read which stock AI phrases its draft holds before anyone else reads it.
 - An agent can read which facts its rewrite dropped.
 - A person can see their post close once the work it asked for is finished.
 - An agent can wait for another project's release, and is woken once that release holds the change.
```

### Precedent

POSIX `time`, for the unit alone. No deviation.

### API

No Skill is added or removed. /benchmark:

```diff
-## 1. Time each stage of the real workload
+## 1. Time each stage of the real workload in processor seconds
+Run it as `bash -c 'time -p <command>'`, and add `user` and `sys`. The sum covers every
+program the command started, on all cores. `real` counts the other programs too, so it is
+never a speed.
```
```diff
+IF a server that already runs does part of the work:
+### Add the server's share
+Read `ps -o time= -p <its process id>` before and after, on a server only this run uses.
+
+### Name each wait beside the number
+Processor seconds leave out a wait on a lock, the network, a server, or a sleep, and someone
+still waits through it. Say what waits, and for what, and remove it like any other limiter.
```
```diff
-## 3. Report the median, the range, the run count, and the limiter
+## 3. Report the median, the range, and the run count in processor seconds, each wait, and the limiter
+Never: the computer's load as the reason for a number.
```

/optimize:

```diff
-Fast means Jakob Nielsen's response-time limits, for whoever waits:
+Fast means Jakob Nielsen's response-time limits, for whoever waits. Each limit here is in
+processor seconds, added over all cores, and the work waits on nothing it could do without:
```

/create-verification, its "Time" and "Timing" lines:

```diff
-- Time: the wall-clock seconds of the full test suite, ...
+- Time: the processor seconds of the full test suite, ..., each measured with /benchmark.
-- Timing: every verification command appends `{command, files, seconds, at}` ...
+- Timing: every verification command appends `{command, files, cpu, waits, at}` ...
-that the timing log holds each command's seconds within its budget
+that the timing log holds each command's processor seconds within its budget
```

/prove, /write-design, /triage, /build:

```diff
-so its Proof holds the result and the time, beside the time of the last run
+so its Proof holds the result and the processor seconds, beside those of the last run
-name the wait and its measured time today
+name the wait and its processor seconds today
-such as tests of 2 minutes against 90 seconds
+such as tests of 120 processor seconds against 90
-I ran the whole suite three times, about 5 minutes, before I could push.
+I ran the whole suite three times, 270 processor seconds, before I could push.
```

### Depends on

none

## The rules every project loads, `packages/claude/rules`

### Capabilities

none

### Precedent

none

### API

`collaboration.md`:

```diff
-Find what causes it and fix it, and never give it to him as the reason.
+Find what causes it and fix it, and never give it to him or to another agent as the reason.
```

### Depends on

none

## Related work

Decisions: [0009](../../architecture/decisions/0009-full-suite-runs-while-agents-build.md) has every agent run the full suite. It stays.

Designs: [checks-answer-fast](../checks-answer-fast/design.md) set the 90 seconds and the 2 minutes. This one names their unit.

Other projects: the Context engineer puts the same lines into the merged setup. Each project changes its own verify Skill and its own timers.

## Overlaps

How work is timed belongs to /benchmark alone. rulebook measures the processor time of each of its rules itself.

## Verification

- **The unit stands everywhere:** `grep -rniE "wall.?clock" packages/agents packages/claude/rules --include='*.md'` finds nothing.
- **The command holds on a busy Mac:** the same calculation, run five times with `bash -c 'time -p ...'`, stays within 0.05 processor seconds.
- **The Prompts pass:** `rulebook check --skip=agentic` on each changed file reports 0 errors.
- **Agents follow it:** the next speed number each project posts is in processor seconds.

## Done when

- An agent that follows the shared instructions times its work in processor seconds.
- No shared instruction lets an agent explain a slow result with the load.

## Revisions

- 1: the first version.
