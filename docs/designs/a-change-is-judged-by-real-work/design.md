# A change to how agents work is judged by what real work shows

## Problem
Jordan corrects the same thing again after its fix was closed, and he pays for changes that made things worse (#th_265ohfes2yf6). In the day to #time:2026-12-23T17:00Z, 74 changes to how we work were closed, half of them within 53 minutes of being filed. 3 of the 74 got another post more than 30 minutes after they closed.

Two kinds of change fail in two ways:

- **What he reads every day.** Three of his corrections of that day repeat one whose fix was closed: #th_2gzoirh77k4i, #th_gs4nts7qz6o3, and #th_wd2tslauax5t. Each repeat was taken as new work, and the closed fix stayed as it was.
- **What he does not read.** #th_qqgdnj7eroyq changed how agents work their inbox. Its first Proposal expected about 3 more wake-ups a day. Jarvis went from 15 wake-ups an hour to 103 in that night, and Jarvis and the project manager together from 9 to 88 dollars an hour at API prices. The thread was closed 46 minutes after the change went live. The fault was fixed about 5 hours later, after 78 wake-ups from one small change were noticed by chance. The jump in cost was first counted about 15 hours after the change, in #th_4ozkn2ym2wru-38o5pj, and nobody linked it to this change.

He decided on 12-21 how each kind is judged:

> we ahve TWO ways to evaluate prompts: a) if the prompt output is observed often & directly (i.e. your instructions & I talk to you daily), I can just try the new setup & correct it again, slowly converging to fewer corrections b) if the prompt output is NOT observed often and is observed indirectly (i.e. code that I don't read), we need to make fewer changes & be deliberate about system redesigns PLUS track our various metrics on a system level ...
> <cite>Jordan, 12-21, quoted in #th_4kcby4nzngrn</cite>

### Cause
/remember step 5 already holds both ways. The steps that close a thread do not, so an agent closes it before either way can show anything:

- /spot-check step 3: "Complete the thread with /board, in the same turn".
- /board step 5: "Complete the thread in the turn its spot check passes".
- /remember step 1: "A mistake found before is a repeat." It names no step for the fix that failed.
- The design template asks "where its output is seen and what that shows when it holds". It does not ask what real cases look like today, so nothing can be compared later.

Where a thread did stay open, it worked. #th_ewb6uya6ikmx waited for the next real bugs. The first one showed that the new line did not hold, and the line was replaced the same afternoon.

## packages/agents
### Capabilities
```diff title="Capabilities.md"
+ A person can see whether a change to how agents work helped. (not built)
+ A person can correct an agent again, and have the fix that failed replaced. (not built)
```
Every other line stays.
### Precedent
Plan-Do-Study-Act, the cycle W. Edwards Deming taught for improving how people work. A change starts with what it is expected to do. The result is compared with that, and the comparison decides what happens to the change. A fault that comes back means that the action was not effective.

Deviation: what Jordan reads every day has no number, because he is the measure, as he decided.
### API changes
none. `cmod board tasks reopen`, `cmod board tasks block --by-check`, and `cmod telemetry sum` exist.

/spot-check, step 3, gets the case it lacks:
```diff title="skills/spot-check/SKILL.md"
  IF it holds:
  ### Complete the thread with /board, in the same turn
+
+ IF it holds, and it changed how agents work where the Architect does not read the result, such as what
+ starts a turn, how work moves, or what a review looks for:
+ ### Keep the thread open until real cases show what the change did
+ The design names the cases the change acts on, and how many there were before it. Block the thread
+ with `--by-check` until enough new ones have happened, which takes hours, not days. Then count them
+ again, and open them to see which line made each one happen. A total alone proves nothing, because it
+ also moves with every other change and with how much the Architect writes. Act on what the cases show:
+ - **It did what was expected:** complete the thread with both counts and the cases.
+ - **A line of it did nothing, or did harm:** take out that line in this turn, and find the cause
+   before you write another one.
+ - **That line is one the Architect approved:** leave it in, and ask him with the cases and their cost.
+ - **The cases do not show which change did it:** leave the change in, and look at the next cases.
+ A second change to the same system waits until these cases are read, because two at once hide what
+ each one did. What the Architect orders goes in at once.
+ Never: a session started to test it.
```
/remember, step 1, says what a repeat does to the fix that failed:
```diff title="skills/remember/SKILL.md"
  A mistake found before is a repeat.
+
+ IF it is a repeat, and a closed thread holds its fix:
+ ### Reopen that thread, and replace the fix that failed
+ `cmod board tasks reopen <thread id> "<the post that repeats the mistake>"`. Its line did not hold, so
+ change that line, or move its meaning to a higher level of step 3.
+ Never: a new thread for the same mistake, or a second line beside the one that failed.
```
/board, step 5, holds the line for an agent that has only /board open. It is the project manager's to decide:
```diff title="skills/board/SKILL.md"
  ### Complete the thread in the turn its spot check passes
+ A change to how agents work, where the Architect does not read the result, stays open until real cases
+ show what it did, as /spot-check step 3 says.
```
### Depends on
cmod, for the Board and the telemetry.

## packages/claude
### Capabilities
none
### Precedent
none, one line of the design template changes
### API changes
```diff title="rules/design-quality.md, ## Verification"
  For a changed Prompt, where its output is seen and what that shows when it holds, as /remember step 5
  says, and never a session started to test it
+ Where the Architect does not read that output: the real cases the change acts on, how many there are
+ today, what each one costs, and what is expected after
```
### Depends on
/spot-check, which reads the cases again.

## Overlaps
- /remember step 5 keeps how each kind is judged. /spot-check only says when the thread closes.
- #th_7nsgv6cw4jqd, at cmod, will show a Prompt's numbers before and after its commit in one command. Nothing here waits for it. `cmod telemetry sum` with `--since` and `--until` gives the cost today.
- #th_uz2t4m5zmotl owns what the 4-hour retro looks for. A reopened thread is a fix that failed, so the retro can read those without a new count.

## UX changes
none. More threads in #channel:how-we-work will stand as waiting, for hours each.

## Architecture
1. Everything copies Plan-Do-Study-Act. No second system is mixed in.
2. The Board still copies Linear: a reopened issue and a blocked issue are Linear's own.
3. The work needs three facts: what was expected, what came, and which fix a repeat belongs to. The design holds the first, the thread's result the second, and the reopened thread the third. What came is read in single cases, because each case shows what made it happen, and a total does not.
4. Today's steps close the thread before the second fact exists. The change is at those steps, with no new Skill, check, report, or schedule.
5. No call changes.

### The night to 12-22 with this change
The design would have named the case: a turn of an agent that starts from a post which does not call it. Jarvis had 37 of those in the 16 hours before. In the third hour after the change there were 122. Each one names the thread its post stands in, and an agent that opens them finds threads that Jarvis had only cleared. That points to one line, `inbox done`, which followed the thread. The line goes. That the owner of a thread hears its replies, which Jordan approved in #th_qqgdnj7eroyq-2onkpj, stays. Neither the new model nor the project manager's own 30-minute wake can produce such a case, so they do not blur it.

What this can not settle is a change with no case of its own, such as a general tone. The agent leaves it in, and says that nothing shows what it did.

### Order of the work
1. The project manager decides the /board line.
2. dotfiles writes the four Prompts with /cc, in one commit, because one without the others leaves two answers to when a thread closes. /board has 29 characters left, so it is restructured first.
3. This change is the first one judged by itself, as Done when says.

### Decision
`0017-a-change-is-judged-by-real-work.md`:

A change to how agents work is judged by what real work shows. Changes were closed when their text was saved, so the Architect repeated corrections, and one change raised the cost of two agents tenfold before anyone counted. What the Architect reads every day is judged by his next correction, and a repeat reopens the fix. What he does not read is judged by the real cases it acts on, counted before and after and opened to see what made each one happen. A line that did not help is taken out, and one he approved goes only with his answer. Rejected: test sessions with made-up work, a verdict from a total that every other change moves too, and a report of its own.

### Rejected
- Keeping every changed Prompt open. For what he reads he is the measure, and an open thread would wait for a correction that may never come.
- A verdict from cost by the hour. It moves with every change of that day, and with whether Jordan is writing.
- A script that reverts a change when a number rises. What a number means needs judgment, and one more check of our own is what he refused in #th_qqgdnj7eroyq-2oippj.
- A daily list of all changes with their numbers. It would be one more report he has to read.

## Verification
The output is seen in the threads of #channel:how-we-work. It holds when a change to what Jordan does not read closes with its two counts and the cases, and when a correction he repeats stands in the thread of its first fix.

The case this change acts on is a closed change to how agents work. 3 of 74 got another look in the day to #time:2026-12-23T17:00Z. After it, each one he does not read shows the cases it was judged by.

## Done when
- The next three changes to what Jordan does not read each close with their cases from before and after, or lose the line that did not help.
- No line Jordan approved is taken out without his answer.
- The next correction he repeats reopens the thread of its first fix, and the line that failed is replaced.

## Revisions
1. The first design.
2. A change is judged by the single cases it acts on, not by a total. Only the line that did harm goes, and one Jordan approved goes only with his answer.
