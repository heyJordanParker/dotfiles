---
name: catch-up
description: Find out what is already settled about a piece of work, then drop it or go on with it. Use before you take over a thread somebody left, before an old backlog thread's turn comes, and before you decide, propose, or replan anything.
---

# Catch Up

- It copies t3's catch-up: check that the work is still needed, then drop it or bring it up to date.

## 1. Read what is settled

Read all four on the subject, under several words each:
1. **Finished work**: `cmod board read --text "<word>"`, and each completed thread it finds.
2. **The files and the code**: what the project's Decisions, `Capabilities.md`, and `UX.md` say, and what runs today, on the development branch.
3. **Open work**: `cmod board tasks list <channel>`, for each thread that touches it.
4. **Jordan's words**: `cmod board read --by jordan --text "<word>"` for his posts, and `cmod sessions search "<word>" --every-project` for what he typed. Read the whole conversation that settled the subject.

His latest words win over his earlier ones. A part they literally settle is answered, so act on it and link them in the thread. A part they do not name is open.
Never: his words read as an answer to anything they do not say.

IF you came here to decide, propose, or replan:
### Stop here, and go back to that step with what you found

## 2. Decide whether the work is still needed

IF it is clearly not needed, because it is done, replaced, or its Problem is gone:
### Drop it
Cancel the thread with the reason, tell each thread that waits on it, and stop what it started, each by its recorded id.
Never: work Jordan asked for dropped as unneeded. It closes only when it is done or he replaced it, and a line he dropped leaves the files with its mark.

IF it is needed, or you are unsure:
### Go on to step 3

## 3. Bring it up to date

IF its design no longer fits today's code or his words:
### Send it back to design with /triage's step 3

### Post where it stands, in one reply
Template:
  What it is: <the Problem, and who still has it>
  Where it stands: <what is built, pushed, and proven>
  What is left: <each open part>
  Next step: <the one Skill you run now>

## 4. Run the Skill of the step it stands at

- `triage`, `backlog`, `todo`: /triage
- `design`: /shaping, or /write-design once a shape is selected
- `review`: /write-design's step 3, or /present when it waits on Jordan
- `build`: /build
- `verify`: /check-proof, then /spot-check
