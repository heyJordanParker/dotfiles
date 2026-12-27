# The repository of our instructions

**Where the instructions live.** In dotfiles, the owner of the computers' setup also got every change to what agents are told. In parkerlabs, they would share a repository with the business. He chose one of their own, and it starts empty.

**What goes where:** what another company could use unchanged runs the setup, such as rulebook's engine. What is only ours stands here: every Prompt, the rules, the hooks, the settings, and the scripts of our Skills.

**Every agent stands in `agents/`:** Jarvis, the project manager, the Context engineer, and each project's orchestrator. Today dent's stands in `dent/.agents/agents/`, and Jarvis's in `parkerlabs/.agents/agents/`. They move in with the switch, together with the rest of the text, once infinity can start agents on this repository.

**infinity runs it,** as its design every-agent-runs-from-our-files says: it joins the prompts with their overrides, turns each file into what a harness loads, and decides which version agents start on. No file here follows one harness.

**A round** is `/improve-instructions`. It copies a session, in the harness that ran it, beside the variant's text, without what the session loaded, such as its instructions and Skill list. So the copy loads the variant, as for his vote of 25 December.

**A principle** is a Skill named `principle-<name>`, whose description says the work it applies to, as pstack's do. `Agents.md` lists them as their entrypoint, and a Skill's step names the principle it needs. So an agent loads one when its work calls for it. Which work each names is written at the switch, and Jordan sees that list there.

**A version** is a tag, with its changes in `Changelog.md`. Which version agents start on is infinity's.

**An override** of ours stands in `projects/<project>/`. How it is written and joined is infinity's. It stands beside the text it changes, so one commit changes both. The case: `/write-test` went on 26 December, and Dent's Skill for tests still sends agents to it. What describes a project's code stays in the project, such as its own instructions file, its Module files, and its verify Skill, because it changes with the code on one branch.

**A repository** stands at `$PROJECTS_FOLDER/<its name on GitHub>`, and one we only read at `$REFERENCES_FOLDER/<name>`. An agent that misses one gets it there.
