---
name: architecture-review
description: Review a whole project for the junk that slows its agents down, such as fixes that needed more fixes, two ways to do one thing, and old code nobody removed, keep one ranked list of it that Jarvis checks, and bring Jordan each cause on it as a designed Proposal he approves before anything is built. Use when the project manager's daily review asks for it, and when the Architect asks for an architecture review.
---

# Architecture Review

- It copies how Google's engineers manage technical debt: they ask their engineers what slows them down, keep one list of it, and pay it off by cost. Google tried 117 measures, and none predicted what its engineers reported, so a number here is a lead, never a problem by itself.
- The project's orchestrator runs it on its own project. It judges the code and its shape, and /retro judges how the work ran.
- The list lives in one thread in the project's channel, `What slows <project> down`. Every review updates that list, and none starts a second one.
- The list is what the agents work from, and Jordan never gets it. He gets one Proposal for each cause on it, and nothing on the list is built before he approves that Proposal.

## 1. Find what slowed the project's agents down since the last review

Read the list's thread for when that was, then what the agents left behind since:
- **Fixes that needed more fixes**: `git log --since=<then> --oneline`, grouped by the system each one touched.
- **Faults that share a system**: `cmod board tasks <your channel>`, and with `--state completed` the finished ones. Each came as its own thread, so nobody has seen them together.
- **The root cause that several threads name**: `cmod board read <your channel> --text "Root cause"`.
- **Designs refused for a cause in the system, and work that took far longer than its `due`**: those threads, whole.
- **What the builders say**: their posts in these threads. Ask a running builder under its post only when the thread does not say what held it up.

Look for the system several of them share, for two ways to do one thing, and for old code nobody removed.

## 2. Look at the whole project

Read each Module's `Module.md`, `Capabilities.md`, and `Precedent.md`, the project's Decisions, and every call its Users have. For each system step 1 found, ask what you would build from zero for its Users today. A difference the project planned, with its reason written down, is not a problem.

## 3. Measure a problem whose cost or place is not clear yet

Run only the measure that answers it, from the repository root. `command -v qlty || brew install qltysh/tap/qlty` installs qlty, `npx -y` fetches dependency-cruiser, and the scripts beside this file need only `python3`.

- Code smells, in a throwaway clone so the repository gets no qlty files: `copy=$(mktemp -d) && git clone -q --depth 1 "file://$PWD" "$copy" && cd "$copy" && qlty init --yes --skip-plugins && RUST_MIN_STACK=536870912 qlty smells --all --sarif`, with a large stack because a big C file overflows the default one, with qlty's defaults: boolean logic, nested control flow, parameters, returns, function and file complexity, identical and similar code.
- Public API surface, cycles between Modules, and stability: `python3 <this folder>/graph.py .`, which counts each Module's exported declarations, finds cycles, and lists each dependency on a less stable Module.
- File-level import cycles and orphans in JavaScript and TypeScript, once per Module with its own tsconfig.json: `npx -y -p dependency-cruiser -p typescript@6 depcruise --config <this folder>/depcruise.cjs --ts-config <Module>/tsconfig.json --output-type json <Module>`. `no-circular` counts the cycles that exist at runtime, and `no-circular-types` the ones only types close. An unresolved import of one of our own files breaks the measurement, so fix the command until only runtime modules, such as `bun:sqlite`, and declared type packages stay unresolved.
- Change coupling: `python3 <this folder>/coupling.py .`, code-maat's coupling over the last year.

IF a language here has no tool that reads it, such as C:
### Say that this language was not measured
A missing tool is installed, never reported as unmeasured.

## 4. Bring the list up to date

### Write each problem as what it costs the agents and what goes away
Read the code behind it. It stands on the list only with a case that happened, and with the smallest fix, deleting first, per /principle-good-architecture-deletes. Several faults with one cause are one problem. The most costly stands first. Taste, and a case nobody has hit, stays off it.
Take a problem off once it is gone, and say so in the thread.
Find the change that brought it, and why the old way stayed, in `git log` and its thread. Then find what Jordan already said about it, with `cmod board read --by jordan --text "<word>"`. One he already ordered gone is his order left unfinished, never a new problem.
When the faults are screens or commands that never did what they were meant to, the cause is that the build started before the design settled what each action does. Propose what changes in how the project plans, because a test only finds the same fault later. A tool only Jordan and his agents use gets no suite in which an agent or a browser walks the app.
Template, as the thread's first post, in plain words:
  **What slows <project> down**

  ## 1. <the problem, in a few words>
  <what goes wrong because of it, for whom, and how often since when>
  <how it came to be: the change that brought it, and why the old way stayed>
  <one /show-me drawing of how it is built today>
  I propose: <what gets deleted or replaced, and what stays>
  <mark>New</mark>, <mark>Waits for Jordan's answer</mark>, <mark>Ordered</mark> with his words and its thread, where he asked for the result and has not approved this way to it, <mark>Approved</mark> with the answer that approved this way, or <mark>Refused</mark> with his words

  <details><summary>Evidence</summary>, holding each fix and thread it was counted from

Create it once with `cmod board post <your channel> "<the list>"`, and change it with `cmod board edit` after that.

IF the list is the same as the one Jarvis last checked:
### Say so in one reply in the thread, and stop here

## 5. Have Jarvis check it

### Post "@<jarvis's handle> The list is up to date: <what changed>" in the thread, and block the thread on him as /write-design step 3 does
He sends back what is wrong or missing under that post. Correct the list, and answer each point that does not hold with the fact that shows it.

## 6. Bring Jordan each new cause as one Proposal of its own

Once Jarvis accepts the list, file each new cause with /triage, with the list as its Source, and take it through /shaping, /write-design, and Jarvis's design review. Jordan then gets the Proposal in that thread, as /board says, and approves every one personally, also a fix the Pipeline would let you accept yourself. It holds how the problem came to be, the system before and after, and each task with what it delivers.
Never: a list of problems as a Proposal, a problem with one line on its fix, or a report that the review found nothing new.

IF he already ordered or approved what ends it:
### Finish it in that thread, and ask him nothing
Reopen the thread when it was closed with a part missing.
When finishing it takes a new design of how a whole system is built, he reviews that design before the build, as /write-design says.

A problem he refused stays on the list with his words, so no later review brings it again.
