# Agents time their work in processor seconds, and nobody blames a busy Mac

## Request

Jordan, 2026-12-26:

> I want to time everything in processor seconds, not clock seconds. In all proejcts.

A processor second is one second in which one core runs the program's own code. It counts no other program. The shared Skills that tell agents to time work name this unit, and /benchmark says how to read it.

> Get all agents to see where they time various things in actual seconds (particularly for development feedback) & get them to traige & start threads for approval on how to fix those.
> (this models rust or whatever)

Each project lists its own places in its own task. This design gives them the one way to time.

Rust's benchmark suite, rustc-perf, judges the compiler by counted instructions and not by the clock, "because it has the least variation". This design copies that, in the unit he named.

> I do NOT want to hear any more excuses that "the mac is overloaded". Shit should be fast & not accumulate. When agents use that excuse, they skip any performance work or half-ass it.

No shared instruction accepts the load as a reason, toward Jordan or toward another agent.

> oh, and I will review anything from Dent and php#; you review the rest & finish it without bothering me (just report after)

Jarvis reviews this design, and Jordan reads the report once it is finished.

## Related requests

> CAPPED AT 90 FUCKING SECONDS
> <cite>Jordan, 2026-12-23, on test suites</cite>

The number stays, and its unit becomes the processor second.

## Problem

Jordan can't tell slow software from a busy Mac, because a clock second also counts the other programs. Agents then blame the load, and the slow work stays.

One fixed calculation ran 11 times on his Mac on 26 December, under a load average of about 265. By the clock it took 2.17 to 6.01 seconds. It took 0.18 to 0.21 processor seconds each time.

The Hook tests of dotfiles, 80 of them, took 27 seconds by the clock in the same hour, and 1.5 processor seconds.

### Cause

1. Agents report clock seconds, because /create-verification asks for "the wall-clock seconds" of every suite and check, and each project's verify Skill comes from it.
2. /optimize and /benchmark give limits and an order to time each stage, and name no unit, so an agent reads the clock.

**Root cause:** the shared Skills chose the clock as the unit of speed. On a computer that many agents share, that number holds everyone's work.
**Also causes:** `collaboration.md` forbids the load as a reason only toward Jordan, so agents still give it to each other.
**Proof:** the same work, timed both ways on the same busy Mac, changed almost threefold by the clock and stayed within 0.03 seconds by the processor.
**Decided by:** dotfiles

Four projects also stop a program after some clock seconds, and that failed correct work. cmod-web-ui lost 11 tests in two runs that way on 26 December, each after about 1 processor second.

## Why

A slow number then always means slow software, so it gets fixed.

## Goal

none

## Current state

An agent runs its suite, reads clock seconds, and explains a high number with the load.

## Solution

/benchmark holds the one way to time: the processor seconds of the work, plus the clock seconds of each wait. The queue for a processor is no wait of the program, so it is left out. A wait for a server counts less than its clock seconds only when the server's own work was measured alone. Every limit in /optimize applies to this sum. /optimize also says when a program may be stopped: when it hangs or never ends, and never because it is slow.

## User's perspective

Jordan reads a number that is the same on a busy Mac and on an idle one. He keeps his limits. A sleep of five minutes counts as five minutes, so no wait slips under a limit.

A suite that spreads its work over eight cores no longer looks eight times faster than it is, so some suites under 90 seconds today will be past the limit.

## UX

An agent finishes a change to a suite. Its Proof says "66 seconds, before 79: 61 of work, and 5 in a sleep in the checkout test." The next agent knows to remove that sleep.

UX.md: none

## Architecture

```diff title="Where an agent learns how to time its work"
 /create-verification, /prove, /write-design
-  "wall-clock seconds", "the time"
+  the time as /benchmark counts it
   /optimize                <- the limits, and when a program may be stopped
     /benchmark             <- how to time
-      "Time each stage"
+      the work, in processor seconds
+      plus each wait, by the clock
 rules/collaboration.md
-  never give Jordan the load as the reason
+  never give anyone the load as the reason
```

```diff title="What a second of a run counts as"
 the program works, or one it started       its processor seconds
 it waits, for anything but a processor     clock seconds
   for a server that this run alone uses    the server's processor seconds
-it waits for a processor                   counted today
+it waits for a processor                   left out
```

**The fault in today's Architecture:** five instructions name a time, and none says how it is measured.

**What places each boundary:** /optimize owns how fast is fast enough, and /benchmark how it is measured.

**What was run:** `time -p` counts the programs a command starts, also two at once. It misses a server's work, and on macOS the work under a parent that is killed or replaces itself. A program that works gains processor time every 2 seconds at a load of 295, and one that hangs gains none. In a second run with 2 minutes, a correct test passed and three hanging ones failed together. In anyhost, a hang that came once passed its second run in 12.6 seconds, under a limit of 90, and shipped. [runs.md](runs.md) holds each run.

**No check is added:** nothing refuses an agent that reports clock seconds, and no run fails for being slow, in either unit.

**The five questions**
1. Yes, rustc-perf: judge a program by its own work, because the clock varies.
2. Yes.
3. It needs the work and the length of each wait. Both are read from the run.
4. Yes.
5. Yes, one way to time, in /benchmark.

**Decisions:** one is added, `0021-work-is-timed-in-processor-seconds.md`:

> # Work is timed in processor seconds
>
> Many agents share one computer, so a clock second also counts the work of the others. Every speed number and every limit on one is in processor seconds, added over all cores, plus the clock seconds of each wait. Only the queue for a processor is left out. A program is stopped when it hangs or never ends, and never because it is slow. Rejected: clock seconds, which change with the load, and a second number by the clock next to the first, which brings the load back as an excuse.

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
+- An agent can learn from the whole test suite in 90 seconds of work and waits, and from a check by hand in 2 minutes of them.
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

[rustc-perf](https://github.com/rust-lang/rustc-perf), Rust's benchmark suite, for how speed is measured. Two deviations: processor seconds in place of instructions, because Jordan named them, and waits are added, because our suites wait and a compiler hardly does.

### API

No Skill is added or removed. /benchmark:

```diff
-## 1. Time each stage of the real workload
+## 1. Time each stage of the real workload: its work, plus its waits
+### Count the work in processor seconds
+Run `bash -c 'time -p <command>'`, and add `user` and `sys`. The sum covers every program the
+command started, on all cores. `real` also counts the other programs on the computer.
+
+IF `real` is far above that sum:
+### Look at what runs in between with `sample <process id>`, before you call it a wait
+A program at work there means that `time` lost its share. On macOS that happens when its parent is
+killed, such as a test browser, or replaces itself with `exec`, as a shell does for the last
+command of `bash -c`. Let the parent end by itself after its programs, or add what
+`ps -o time= -p <ids>` shows for each just before.
+
+### Add each wait in clock seconds
+Find each with `sample <process id>`, or `strace` on Linux: a sleep, a lock, a server, a model.
+Leave out only the wait for a processor.
+
+IF a wait for a server on this computer holds other programs' work too:
+### Measure the call on a server that only this run uses
+Add the server's processor seconds in place of the wait. Until you did, the clock seconds count.
```
```diff
-## 3. Report the median, the range, the run count, and the limiter
+## 3. Report the median, the range, the run count, the work, each wait, and the limiter
+Example: "66 seconds: 61 of work, and 5 in a sleep in the checkout test."
+Never: the computer's load as the reason for a number.
```

/optimize:

```diff
-Fast means Jakob Nielsen's response-time limits, for whoever waits:
+Fast means Jakob Nielsen's response-time limits, for whoever waits, in seconds as /benchmark
+counts them:
```
```diff
-Never: a check, a script, or a time limit that stops or fails a slow run whose tests pass, ...
+Never: a check, a script, or a time limit, in any unit, that stops or fails a slow run whose
+tests pass, ...
+
+IF a program or a test can hang or never end:
+### Stop it only once it can't finish
+- **It hangs:** its processor time, and that of the programs it started, has not grown for 10
+  minutes. A shorter limit stops a program that waits for a server at work.
+- **It never ends:** it used many times the processor seconds of its slowest correct run, as
+  `ulimit -t` counts them.
+
+IF a test runner stops each test after some clock seconds:
+### Keep that limit short, and run only the tests it stopped once more, all at once, with 2 minutes
+The short limit shows a builder at once that a test waits for what never comes. It also stops a
+correct test on a busy computer, and the second run lets that one pass.
+Never: a second run for a test that failed for any other reason.
+
+IF a stopped test passes the second time in less than the short limit:
+### Treat it as a failed test, and find what it waited for
+A slow computer did not stop it, unless the other tests slowed as much between the two runs. It
+waits for something that comes only sometimes, and so will the User.
+
+IF a User hit slowness that a test has to keep away:
+### Compare the processor time of that one call
+Example: a search over a long name froze the page, so its test measures that search alone.
```

/create-verification, its "Time" and "Timing" lines:

```diff
-- Time: the wall-clock seconds of the full test suite, ...
+- Time: the seconds of the full test suite, ..., as /benchmark counts them.
-- Timing: every verification command appends `{command, files, seconds, at}` ...
+- Timing: every verification command appends `{command, files, work, waits, at}` ...
-that the timing log holds each command's seconds within its budget
+that the timing log holds each command's work and waits within its budget
```

/prove, /write-design, /triage, /build:

```diff
-so its Proof holds the result and the time, beside the time of the last run
+so its Proof holds the result and the time as /benchmark counts it, beside the time of the last run
-name the wait and its measured time today
+name the wait and its time today, as /benchmark counts it
-such as tests of 2 minutes against 90 seconds
+such as tests of 120 seconds against 90, as /benchmark counts them
-I ran the whole suite three times, about 5 minutes, before I could push.
+I ran the whole suite three times, 270 processor seconds of work, before I could push.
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

Designs: [checks-answer-fast](../checks-answer-fast/design.md) set the 90 seconds and the 2 minutes. This one names their unit. Its line against a time limit that fails a green run stays, and now covers any unit.

Other projects: the Context engineer puts the same lines into the merged setup. Each project changes its own verify Skill, its own timers, and its own limits that stop a program.

## Overlaps

How work is timed belongs to /benchmark alone. rulebook measures the processor time of each of its rules itself.

## Verification

- **The unit is the same everywhere:** `grep -rniE "wall.?clock" packages/agents packages/claude/rules --include='*.md'` finds nothing.
- **A wait counts:** a list of cmod's sessions is reported at its wait for `cmod serve`, and not at 0.06.
- **A lost child counts:** a helper that worked for 0.5 seconds under a killed parent is reported at 0.5.
- **The Prompts pass:** `rulebook check --skip=agentic` on each changed file reports 0 errors.
- **Agents follow it:** the next speed number each project posts names its work and its waits.

## Done when

- An agent that follows the shared instructions times its work in processor seconds.
- A long wait counts against the limits, and a slow run that works is never stopped.
- No shared instruction lets an agent explain a slow result with the load.

## Revisions

- 5: a test that passes its second run in less than the short limit still counts as failed, because the load can't have stopped it.
- 4: `real` far above the sum is looked into, because macOS also loses work through `exec`. A test runner keeps its short limit, and the tests it stopped run once more, all at once, with 2 minutes.
- 3: a wait counts by the clock unless the server behind it was measured alone, a hang is called after 10 minutes, and a killed program's work is read before the kill. Revision 2 gave each kind of wait its own count, and a shared server fit none.
- 2: waits count, a program is stopped only when it can't finish, and the Precedent is Rust's benchmark suite.
- 1: the first version.
