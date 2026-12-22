# Long work shows as one Board reply its agent keeps editing

## Problem
claude-inbox's progress tool leaves with #th_lhvui7obzzho, and no other Prompt told an agent to show progress. Agents set a plan by themselves, then leave it standing: 22 minutes 49 seconds with no rule, and 13 minutes 56 seconds with the first rule tried (#th_57ilniugzorp-2rmcpj). Nothing else records a plan. Opus 5.6 has no task list of its own, and the Pipeline's step posts come once per stage.

## Modules
- packages/claude: `rules/progress.md`, a new rules file that every session loads.
- Overlaps: none since inbox 0.18.3, which cut the same rule for its own tool.

## Capability changes
none. Jordan approved an agent's UI as the Board reply it keeps editing in #th_p6gjgqvvezum-2o7lpj, and cmod-claude-code draws it as one card.

## UX changes
none. The card shows the work's parts and the best result so far.

## Precedent
Anthropic's Claude Code Action on GitHub: the agent keeps one comment, writes its parts there as a checklist, and edits it as it works. Its prompt says "Never create new comments. Only update the existing comment". One deviation: ours edits after each result too, because an edit per finished part left the reply standing for 20 minutes.

## Architecture
`rules/progress.md`, live since dfc2de2:
```text
### Show long work as one progress reply, and keep it current
Before the first file change, reply in the work's Board thread with its parts as a task list.
After each test, measurement, build, or launch, your next command starts with the edit that
shows where the work stands: `cmod board edit <reply id> "<the parts, the best result so far,
and what runs now>" && <the next step>`. An edit replaces what is no longer true, so the reply
stays short.
Never: a log of every try, or a part that stays open while its result changes unshown.
```
- It sits in a file of its own, not in /board. One of three runs with the rule in /board never opened that Skill and showed no progress at all.
- An edit reaches no inbox. `arrivalsFor` in cmod's cli/src/board/inbox.ts adds an item for a new post and for no edit.

## Verification
The converter task of #th_57ilniugzorp, in fresh sessions at medium effort. "Behind" is the share of the run in which the reply lacked a result the agent already had.
```text
the rule                            runs   posted its parts   behind          longest wait
an edit when a part ends            2      2 of 2             85%, 92%        20.3 min
this text, alone in the folder      3      3 of 3             8%, 13%, 37%    4.1 min
this text, in collaboration.md      6      6 of 6             46% to 89%      13.5 min
this text, in /board                3      2 of 3             31%, 74%        5.7 min
this text, in rules/progress.md     2      2 of 2             32%, 84%        8.2 min
```
A third run of the last row never started.

What this shows, and what it does not:
- Every session that has the rule loaded posts its parts before its first file change and edits them as they finish.
- No wording or place kept the reply current in every run. The same text gave 32% and 84% in one place. A reply an agent types by hand will fall behind at times, and this rule does not promise otherwise.

## Done when
- In more than one fresh Opus session with long work, the plan is up as one Board reply before the first file change and is edited as its parts finish. This is the thread's own bar, and all 8 runs that loaded the live rule meet it, 5 on Opus 5.6 and 3 on Sonnet 5.6.
- No Prompt a session loads tells it to use the inbox's progress tool. A fresh session in claude-inbox's own folder, where the linked plugin is 0.18.2, quotes every line it loaded on progress, and this rule is the only one that says where progress goes.
