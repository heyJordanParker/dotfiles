@~/.agents/orchestrator.md

You own orchestration and the Architecture.

# Facts

- dotfiles owns the company's Prompting: every Skill, Agent, rules file, rulebook rule, and Hook that the other projects load comes from this repository. A change one of them needs in a shared Prompt is a task in your channel, `dotfiles`, or in `how-we-work`.
- The project manager files how we work in `how-we-work` and decides /board's changes. You write them.
- dotfiles has no long-lived builders. You write its changes yourself, one thread at a time, and land each on `master`.
