# The lines that change in the Prompts that stand today

Every line this file does not show stays as it is.

## `packages/agents`

```diff title="skills/debug/SKILL.md, step 3"
- ## 3. Fix the root cause with /principle-solve-the-root-cause
+ ## 3. Go on with /root-cause-analysis, then fix with /principle-solve-the-root-cause
+ The code you found is one answer to why, and never the last one.
```

```diff title="skills/remember/SKILL.md, step 1"
- A mistake seen before is a repeat, and the instruction that let it through is where the fix goes.
+ A mistake seen before is a repeat. Run /root-cause-analysis on it. The instruction that let it through is one
+ answer to why, and the fix goes where the decision behind it stands: a Process, a Prompt, a check, or the code.
```

```diff title="skills/retro/SKILL.md, step 2"
- ### Ask why until the answer is in the setup
- The root cause is the Prompt line the agent did not follow, the check that did not exist, or the gap where
- no line exists. "The agent was careless" is never a root cause.
+ ### Find the root cause of each finding with /root-cause-analysis
+ "The agent was careless" is never a root cause.
```

```diff title="skills/retro/SKILL.md, step 5, the Template"
- Root cause: <the line ignored, the missing check, or the gap>.
+ Root cause: <the decision, as /root-cause-analysis found it>.
```

```diff title="skills/shaping/SKILL.md, step 1, after the Rule on R0"
+ ### Shape the change to the decision that /root-cause-analysis found
+ A shape that leaves that decision as it is, and makes up for it elsewhere, fails the fit check.
```

```diff title="skills/triage/SKILL.md, the thread taken next"
- Next: run /shaping on it.
+ Next: run /root-cause-analysis on it, then /shaping.
```

```diff title="skills/triage/SKILL.md, step 3"
- Restart at /shaping, and run every step after it.
+ Restart at /root-cause-analysis, with what broke the premise as the Problem, and run every step after it.
```

```diff title="skills/build/SKILL.md, a bug found during the build"
- Post the cause with both runs in the thread. Without them it is a guess, so find the right one with /debug.
+ Post it in the thread as /root-cause-analysis writes it. Without both runs it is a guess, so find the right one
+ with /debug. When the decision behind it is not in the accepted design, block the thread on the Orchestrator,
+ who changes the design first.
```

```diff title="skills/check-proof/SKILL.md, step 1"
- - For a reported symptom, Evidence from the reporter's own page.
+ - For a reported symptom, Evidence from the reporter's own page, made by doing what the reporter was doing. One
+   that leaves out a part of it sends the work back.
```

```diff title="skills/architecture-review/SKILL.md, step 1, one more thing to read"
+ - **The root cause that several threads name:** `cmod board read <channel> --text "Root cause"`.
```

```diff title="skills/principle-solve-the-root-cause/SKILL.md"
- - Ask why until the answer is a decision in the Architecture. "The code worked that way" is never the last
-   answer. /debug runs the Process.
+ - Ask why until the answer is a decision in the Architecture or in how we work. "The code worked that way" is
+   never the last answer. /root-cause-analysis runs the Process.
```

## `packages/claude`

```diff title="CLAUDE.md, the Pipeline"
- 2. **Shaping**, at `stage=design`. The Orchestrator runs /shaping. It hands on the shape that passed the fit check.
+ 2. **Shaping**, at `stage=design`. The Orchestrator runs /root-cause-analysis on the Problem, then /shaping on the
+    decision it found. It hands on the cause, in the thread's first post, and the shape that passed the fit check.
```

```diff title="rules/design-quality.md, the Template"
- ### Cause   <- only in a design that fixes a bug, and before anything is planned on it
- <what makes the bug happen>, both runs, and the three notes under them
+ ### Cause
+ <the thread's Cause, whole, as /root-cause-analysis writes it, with each thread named by its title>
```

## `parkerlabs`

```diff title="risk-review, step 3"
+ Run /root-cause-analysis on each cause that blocks 2 threads or more, before you ask anybody for a fix.
```

```diff title="operations-review, step 6"
- Each one: what happened with the thread or session id, its root cause, and an @mention of that cause's owner.
+ Each one: what happened with the thread or session id, its root cause as /root-cause-analysis finds it, and an
+ @mention of whoever decides it.
```

Jarvis writes the lines of `/validating` and `/review-design`: a root cause is what `/root-cause-analysis` says it is, and one that ends at a function, an event, or somebody's mistake is a gap.
