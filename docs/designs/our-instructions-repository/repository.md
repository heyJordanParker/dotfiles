# The repository of our instructions

**Where the instructions live.** In dotfiles, the owner of the computers' setup also got every change to what agents are told. In parkerlabs, they would share a repository with the business. He chose one of their own.

**What goes where:** what another company could use unchanged runs the setup, such as rulebook's engine. What is only ours stands here: every Prompt, the rules, the hooks, the settings, and the scripts of our Skills.

**Every agent stands in `agents/`:** Jarvis, the project manager, the Context engineer, and each project's orchestrator. Today dent's stands in `dent/.agents/agents/`, and Jarvis's in `parkerlabs/.agents/agents/`. cmod and Claude Code also read the agents in `~/.agents/agents`, so dotfiles links them there, and an agent starts the same in any folder.

**infinity runs it,** as its design every-agent-runs-from-our-files says: it joins the prompts with their overrides, and hands them to the harness. Until it does, cmod, Claude Code, and rulebook read the files where they read them today, and dotfiles links them there.

**What is live is what is released.** A version is a tag, with its changes in `CHANGELOG.md`. `release <version>` copies the tag to each computer and points the links at it, and `rollback` points them at the version before. Today a file saved in dotfiles is live before anybody committed it.

**An override** of ours stands in `projects/<project>/`. How it is written and joined is infinity's. It stands beside the text it changes, so one commit changes both. The case: `/write-test` went on 26 December, and Dent's Skill for tests still sends agents to it. What describes a project's code stays in the project, such as its CLAUDE.md, its Module files, and its verify Skill, because it changes with the code on one branch.

**A repository** stands at `$PROJECTS_FOLDER/<its name on GitHub>`, and one we only read at `$REFERENCES_FOLDER/<name>`. An agent that misses one gets it there.
