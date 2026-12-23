# A design for a bug shows its cause taken away and put back

## Problem
Agents still plan a fix on a cause they did not prove (#th_ewb6uya6ikmx). Then the design is thrown away, or the bug stays. Jordan approved the rule against it, and asked today what became of the problem.

> also what the shit is going on with the original f\*cking problem here??
> <cite>Jordan, 12-23, #th_ewb6uya6ikmx-4dkbpj</cite>

It happened in #th_ggdxtkwdy4je, whose first design was sent back for its cause, and in #th_a6lyrkmzgl5p, where Dent found by itself that its first cause was wrong. Two bugs in our Prompts had the same fault, #th_yiysjunlsczt and #th_gd6lbzshl236.

Cause: the rule stands in /debug, and agents do not open /debug. In seven days one session did. Three Skills name it, and an agent almost never opens a Skill that the one it has open names: 1 of 89 sessions went from /triage to /debug, and 1 of 19 from /write-design to /precedent. What agents do follow is the design template. Every design has its sections, because the template asks for them.

## packages/claude
### Capabilities
none
### Precedent
none, one line of the template changes
### API changes
The template asks for the proof in the place where the cause is written:
```diff title="rules/design-quality.md"
  ## Problem
- <the thread's Problem line: ..., then what the system does today, and the Source>
+ <the thread's Problem line: ..., then what the system does today, and the Source. For a bug in code, its cause, with the run where it is taken away and the bug is gone, and the run where it is back and the bug returns. Without both runs it is a guess, and /debug finds the right one. An event that happened once is shown from its logs. For a mistake a Prompt caused, the lines that caused it, as /remember step 1 finds them>
```
### Depends on
/debug, for how to find a cause in code, and /remember, for one in a Prompt

## Overlaps
/debug keeps how a cause is found and proven. The template asks for the result.

## UX changes
none

## Architecture
1. No system changes, so no Precedent does.
2. /debug still holds.
3. The proof has one home, the design's Problem, where the reviewer reads the cause.
4. Today the order stands where nobody is at that moment.
5. No call changes.

### Rejected
- One more Skill or rule that names /debug. Three name it, and nobody opens it from there.
- A check that refuses a design with no two runs. The rule asks for them where they are written, and a script can not tell a bug from a feature.

## Verification
`rulebook check` finds no error in the file. Each orchestrator accepts its own fixes, so whether the line holds shows in the bugs: one with a wrong cause comes back. The daily review of each project, #th_6w3gk7hc3urn, starts from the fixes that needed another fix, and finds it there.

## Done when
- The next five designs that fix a bug in code show both runs under Problem.
- None of those five bugs needs a second fix within a week.

## Revisions
1. The first design.
2. A mistake a Prompt caused is shown by its lines, never by runs. The proof that it holds is a bug that does not come back.
