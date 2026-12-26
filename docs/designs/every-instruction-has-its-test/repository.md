# The repository of our instructions

**Where the instructions live.** In dotfiles, the owner of the computers' setup also got every change to what agents are told. In parkerlabs, they would share a repository with the business. He chose one of their own.

**What goes where:** what another company could use unchanged runs the setup, such as rulebook's engine. What is only ours stands here.

**infinity runs it,** as its design every-agent-runs-from-our-files says: it joins the prompts with their overrides, and hands them to the harness. Until it does, cmod, Claude Code, and rulebook read the files where they read them today. dotfiles links them there from `$PROJECTS_FOLDER/instructions`, and keeps nothing else of them.

**What is live is what is pushed.** The root folder only pulls, and each change is made in a worktree. Today a file saved in dotfiles is live before anybody committed it.

**An override** of ours stands in `projects/<project>/`. How it is written and joined is infinity's. It stands beside the text it changes, so one commit changes both. The case: `/write-test` went on 26 December, and Dent's Skill for tests still sends agents to it. What describes a project's code stays in the project, because it changes with the code on one branch. A project's agent file and its overriding Skills move once infinity starts its agents, because nothing joins an override before.

**A repository** stands at `$PROJECTS_FOLDER/<its name on GitHub>`, and one we only read at `$REFERENCES_FOLDER/<name>`. An agent that misses one gets it there.
