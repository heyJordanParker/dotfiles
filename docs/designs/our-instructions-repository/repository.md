# The repository of our instructions

**Where the instructions live.** In dotfiles, the owner of the computers' setup also got every change to what agents are told. In parkerlabs, they would share a repository with the business. He chose one of their own, and it starts empty.

**What goes where:** what another company could use unchanged runs the setup, such as rulebook's engine. What is only ours stands here: every Prompt, the rules, the hooks, the settings, and the scripts of our Skills.

**Every agent stands in `agents/`:** Jarvis, the project manager, the Context engineer, and each project's orchestrator. Today dent's stands in `dent/.agents/agents/`, and Jarvis's in `parkerlabs/.agents/agents/`. They move in with the switch, together with the rest of the text, once infinity can start agents on this repository.

**infinity runs it,** as its design every-agent-runs-from-our-files says: it joins the prompts with their overrides, turns each file into what a harness loads, and decides which version agents start on. No file here follows one harness.

**A round** is `/improve-instructions`. It copies a session, in the harness that ran it, beside the variant's text, without what the session loaded, such as its instructions and Skill list. So the copy loads the variant, as for his vote of 25 December.

**A principle** is a Skill in `skills/principles/<name>/`, named by its folder, such as `one-way`, as Jordan asked on 26 December: "those should just be nestable". It loads as any Skill does, and no file lists it.

**A version** is each change agents load, a round's pick and his own order alike, as Langfuse makes every saved prompt a version. It is a tag, with its changes in `Changelog.md`. infinity picks the version agents start on, and writes the tag each time it hands an agent a prompt, with the time, because a session loads its text again after each compaction. So a moment of a session, such as a post Jordan corrected, names the versions it held then, as Langfuse ties each trace to its prompt version. What one change did shows in two places. Its round set it blind against the text before it. And each correction of Jordan's lands on a moment of a session, whose tags name the text it ran, so a fault that comes back after a change points at that change. The three metrics, read over a week, show the trend across that week's versions, and no single change. When two changes reach one agent between two of his corrections, the next correction names both, and alone can't tell which one caused it. On 27 December cmod's orchestrator got a new line in its agent file and a new end to ai-slop-lint within hours, so a correction of its posts the day after names both.

**An override** of ours stands in `projects/<project>/`. How it is written and joined is infinity's. It stands beside the text it changes, so one commit changes both. The case: `/write-test` went on 26 December, and Dent's Skill for tests still sends agents to it. What describes a project's code stays in the project, such as its own instructions file, its Module files, and its verify Skill, because it changes with the code on one branch.

**A repository** stands at `$PROJECTS_FOLDER/<its name on GitHub>`, and one we only read at `$REFERENCES_FOLDER/<name>`. An agent that misses one gets it there.

Decision, in `instructions`: "A change to the instructions is tried only in a round Jordan unblocks and reads. Graders were rejected, because they scored his pick lower."

**Metrics.** They stand on one page, drawn again after each round:

- Proposals he approves at first sight: 18% on 26 December.
- Words agents send him a day: 66,000 to 78,000.
- His messages with swearing in them: 59% on 26 December. Since 7 December a day had 19% to 70%, so a round is judged over a week.

The Context engineer counts all three from the Board.

**Precedents and facts:**

1. One Precedent, error analysis, as under Solution. Deviations: no automated evaluator, by his word, and he reads a round's answers blind, because he picks between versions.
2. Versions copy Langfuse: each trace names the prompt version it ran.
3. Every other Precedent holds.
4. The facts: his words, in the fault's thread. The text, in the instruction. Who changed it and for which thread, in git.
5. The instructions get one repository.
6. Changing an instruction has one way: a round, or his own words.
