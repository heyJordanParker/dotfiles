# Jordan steers what every agent is told, and sees which version each agent ran and what each change did

## Request

[request.md](request.md) holds each of his posts on this, whole and dated, with the part of this design that does it. The newest:

> I want the FULL fcuking proposal to have been traiged, shape,d and designed. (27 December)

> how does this solve the original problem we're solving which is VERSIONING our prompts & tracking which prompts were active when & how did they affect shit? (27 December)

> I asked for a MANUAL eval process WITH ME. Not an automated one. (27 December)

## Related requests

- infinity's design `every-agent-runs-from-our-files`: the format of each prompt file, and how a device, the workspace, and a project change one.
- infinity's design `one-app-runs-your-agents`: its `telemetry` keeps "what a prompt change did".

## Problem

Jordan corrects about every second post, and the next agent makes the same mistake. On 26 December he approved 4 of the 22 proposals he answered at first sight. A correction that gets into the text goes live for every agent the moment someone saves a file, untried, and no session records which text it ran. So nobody can say which change brought a fault back, and nobody can take one change back.

On 26 December the dotfiles agent deleted his "Answer the question and change nothing" from its own files, in dotfiles commit 833c814, live for all agents at once. In the three days before, 16,500 test sessions ran that he never saw, and their graders scored the text he picked lower than the old one.

## Why

He changes how all agents work in one place, sees a change work on the posts agents failed him with before any agent runs it, and takes back the one change that did harm.

## Goal

none

## Current state

What agents are told stands in five places: dotfiles' `packages/claude` and `packages/agents`, which `~/.claude` and `~/.agents` link to; Jarvis's and the project manager's files in parkerlabs; each project's `CLAUDE.md` and orchestrator file; cmod's and rulebook's plugins; and the Context engineer's own file in `instructions`. An agent saves a change in its repository, and it is live at once.

## Root cause

1. He corrected the same faults again and again, and each correction went into the file of whichever agent he told, live for all at once.
2. The text has no owner, no versions, and no record of which text a session ran. So no change is tried on his cases first, and a fault that comes back points at no change.

**Root cause:** nobody ever decided where what agents are told lives, who changes it, and how a change reaches them. It grew as files in each agent's own repository, live when saved.
**Also causes:** the graders and sessions he never saw, run by four agents each on their own; his lines lost in rewrites; 516 of the 698 commits to dotfiles' prompt folders name no thread, so their reason is lost.
**Proof:** dotfiles commit 833c814, the links of `~/.claude` and `~/.agents`, and the commit count, read on 27 December.
**Decided by:** Jordan, as how we work.

## Solution

What agents are told becomes one prompt store, as in Langfuse's prompt management: the repository `instructions`, which the Context engineer alone writes. Every change is a version. Agents run only released versions, never the copy someone edits. infinity records the version of each prompt it hands an agent, so each correction of his and each number shows against the version that produced it. A change is tried first as an experiment on the posts agents failed him with, and he picks blind among the answers.

## Ways

[ways.md](ways.md) sets three ways against each line of request.md. This one has a yes at every line.

## User's perspective

He corrects agents on the Board, as today. For each fault he unblocks one experiment, picks blind on one page, and his pick goes live. What he orders exactly goes live that day. He sees per version how often he corrects, approves at first sight, and swears. He gives up the automated tests and graders.

## UX

none

## Architecture

![Who changes what agents are told](artifact:ar_2csxd4jo4fop)

**`instructions`**, a private repository, is the workspace layer of infinity's `layers.md`: each device holds it as `~/.agents`. Files follow infinity's `files.md`, with principles under `skills/`, as he said on 27 December.

```text
instructions/
  Agents.md
  Domain.md
  agents/            every agent, each project's orchestrator included
  roles/
  guidelines/        today's rules folder, by infinity's files.md
  skills/            <name>/Skill.md, with its scripts
    principles/      <name>/Skill.md
  hooks/             each program, with its prompt as a .md file
  rulebook/          our checks, and their configuration
  settings/          our configuration
  projects/          <project>/: what that project changes in them
  devices/           <device>/: what that device changes in them
  docs/
    architecture/
      decisions/
    designs/
```

**A version** is one commit on `master`, one change each, numbered by its place: `v143`. Its message names his post, and the experiment if one ran. A draft is a branch. `master` is what agents run, as Langfuse's `production` label is.

**infinity** keeps `~/.agents` on each device as a clone at `master` that nobody edits, and runs the experiments' sessions. It records each text a session holds, with its source: an `instructions` version, a project's commit, or a plugin's version, such as cmod 38.0.3. So a fault a cmod release brings back counts against that release. The Context engineer asks infinity for each call below.

**The Board** holds one thread per fault in the `instructions` channel. Its cases, the posts he corrected for that fault, are the experiment's situations, as a Langfuse dataset's items come from failed traces.

**An experiment**, by `/improve-instructions`:
1. The Context engineer proposes it in the fault's thread: the cases, one post he approved, to show what an idea breaks, and today's text beside each idea alone. Mixes of ideas that won alone come next time. The proposal says how much runs: one forked session for each post and each text. Two cases and one approved post on today's text and three ideas are 12 sessions, on the subscription, so nothing is billed. Nothing more runs.
2. He unblocks it, once. The drafts are committed after his notes, and each case's session is forked at the message before the post, on each draft, read-only.
3. He gets one page: each case with its answers, unnamed and shuffled. He picks, and writes notes, as in a Langfuse annotation queue.
4. The Context engineer releases his pick, by his post. His notes shape the next proposal.

**Checks:** rulebook refuses a commit to `instructions` by anyone but the Context engineer, a release that names no post of his, and a commit that removes a line without naming that line's thread. Each comes from a case: four agents changing and testing text each on their own, totalrecall's orchestrator shipping a change he never approved in 0.12.42, and the dotfiles agent's deletion.

**The five questions:**
1. It copies Langfuse's prompt management, experiments, and annotation queues. Departures: one version covers all prompts, because an agent reads about twenty together; git holds them, because they are files with programs; a change is taken back by a version that reverts it, because moving the label back also drops each good change since; no model or program scores, because he refused graders.
2. Yes: infinity's layers and files hold, with principles under `skills/`.
3. Facts: the text, by the Context engineer; each load, by infinity; his judgment, by the Board. What a change did is joined from these, never stored.
4. Today's links make a saved file live, so they go: `~/.agents` becomes infinity's clone.
5. One call per action: release, revert, read, fork, and see.

**Data:** this plan adds to `instructions` the folders, `Agents.md`, `/improve-instructions`, and the three checks. It changes nothing elsewhere. The text moves in with the switch, its own design, once infinity reads `~/.agents`.

## `instructions`, `~/Developer/instructions`

### Capabilities
```diff
+ - A person can see every version of what agents are told, with its reason.
+ - A person can release a version, and take one back.
+ - A person can see which version each prompt of a session came from, at any moment.
+ - A person can see per version how often Jordan corrects, approves at first sight, and swears.
+ - Jordan can try a change on the posts agents failed him with, and pick it blind.
+ - Jordan can trace each line to the words of his that asked for it.
```
### Precedent
Langfuse, with the departures above.
### API
```diff
+ infinity prompts release <branch> --by <post>     merges, and every device has it
+ infinity prompts revert <version> --by <post>     a new version that undoes one
+ infinity prompts list                             each version, its reason, and when each device got it
+ infinity prompts read <path> --session <id> --at <time>   what that session held then
+ infinity sessions start --fork <session> --at <message> --prompts <branch> --readonly
+ infinity telemetry prompts [<version>]           the numbers before and after a version
+ /improve-instructions                             one experiment, once he unblocks it
```
### Depends on
infinity, rulebook, the Board.

## Related work

Decisions: none.
Designs: infinity's two above; this one asks it to put principles under `skills/`, hold `~/.agents` at `master`, and add the calls above.
Other projects: infinity builds the calls, rulebook runs the checks.

## Overlaps

- Which version agents start on: infinity, not `instructions`.
- What a change did: infinity's `telemetry`.

## Verification

None runs until he approves this process.

## Done when

- `ls ~/Developer/instructions` shows the tree above, and nothing outside it changed.
- A commit to `instructions` by another agent is refused.

## Revisions

22. An experiment's proposal says how many sessions it runs, and each record names a plugin's version too.
21. Designed again from his words, shaped against two fresh ways: agents run only released versions, a version reverts one change, and rulebook guards who changes what.
20. The real downside of versions.
1 to 19. In git history.
