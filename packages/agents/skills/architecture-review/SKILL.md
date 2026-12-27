---
name: architecture-review
description: Review a whole project for what slows its agents down, such as fixes that needed more fixes, two ways to do one thing, and old code nobody removed, and bring the Architect each cause as a designed proposal. Use when the daily review of a project is due, and when the Architect asks for an architecture review.
---

# Review a whole project

- Precedent: how Google's engineers manage technical debt. They ask the engineers what slows them down, keep one list of it, and pay off the most costly first. A number is a lead, and never a Problem by itself.
- The project's orchestrator reviews its own project. It judges the code and its Architecture. How the work ran is /retro's.
- The list stands in one thread in the project's channel, `What slows <project> down`. Every review brings that list up to date. Agents work from it, and the Architect never gets it.

## 1. Find what slowed the work since the last review

The list's thread says when that was. Read what the agents left behind since then:

- **Fixes that needed more fixes:** `git log --since=<then> --oneline`, grouped by the system each one touched.
- **Faults in one system:** `cmod board tasks <channel>`, and with `--state completed` the finished ones. Each came alone, so nobody has seen them together.
- **Designs refused for the system under them, and work that took far longer than its `due`:** those threads, whole.
- **What held a builder up:** its posts there. Ask it only when they don't say.

Look for the system that several of them share.

## 2. Look at the whole project

Read each Module's files, the decisions, and every call its Users have. For each system from step 1, write what you would build from nothing for its Users today. A difference somebody planned, with its reason written down, is no problem.

Measure only what is still unclear after that, from the repository's root:

- **How big each public API is, cycles between Modules, and which one leans on a less stable one:** `python3 <this folder>/graph.py .`
- **Files that change together:** `python3 <this folder>/coupling.py .`
- **Import cycles and unused files in JavaScript and TypeScript,** once for each Module with its own tsconfig.json: `npx -y -p dependency-cruiser -p typescript@6 depcruise --config <this folder>/depcruise.cjs --ts-config <Module>/tsconfig.json --output-type json <Module>`. Go on only when every import of our own files resolves.
- **Repeated and tangled code:** `qlty smells --all --sarif`, in a throwaway clone after `qlty init --yes --skip-plugins`, with `RUST_MIN_STACK=536870912`. Install it with `brew install qltysh/tap/qlty`.

Say which language no tool here can read.

## 3. Bring the list up to date

Several faults with one cause are one problem. Each stands there with a case that happened, the most costly first. Find the change that brought it in `git log` and its thread, and what the Architect said about it before. Take off what is gone.

  **What slows <project> down**

  ## 1. <the problem, in a few words>
  <what goes wrong because of it, for whom, how often, and since when>
  <the change that brought it, and why the old way stayed>
  <how it is built today, drawn>
  Then: <what goes or is replaced, and what stays>
  <New, waits for the Architect, ordered, approved, or refused, with his words and the thread>

  <details><summary>Evidence</summary> <each fix and thread it was counted from></details>

IF the Architect refused a Problem on it:
### Keep it there with his words, so that no later review brings it again

IF the list is the same as before:
### Say so in one reply, and stop

## 4. Have Jarvis check the list

Mention him in the thread with what changed, and block it on him. Correct what he finds, and answer the rest with the fact against it.

## 5. Bring each new cause to the Architect

File each new cause with /triage, and take it through /shaping, /write-design, and Jarvis's /review-design. Then the Architect gets one proposal for it, with /present, and approves each one himself, also one you could accept otherwise. Nothing on the list is built before that. He hears nothing on a day with nothing new.

IF he already ordered or approved a change:
### Finish it in its own thread, without a new yes
