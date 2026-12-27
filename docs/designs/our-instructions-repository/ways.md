# Three ways, set against each line of the request

Part of [the design](design.md). The lines are those of [request.md](request.md), numbered as in the list the two fresh agents got: 1 to 36 are his wishes, and 37 to 41 what agents have today.

## The ways

- **Revision 20**, refused on 27 December: `instructions` holds the text, a version is a tag, infinity tags each load, and a round's pick is committed where agents load the text.
- **Way A**, by a fresh agent: agents load only released versions, never the copy someone edits. A release names his post, and rulebook refuses a deleted line that names no thread.
- **Way B**, by another fresh agent: a version is a commit on `master`, infinity keeps `~/.agents` as a clone nobody edits, and only the Context engineer may commit.

The design takes A and B, which differ only in names: B's clone and commits, A's release by his post and read-only forks, and B's count of a version's effect only in sessions that held the changed file.

## The lines where a way says no

1. He iterates without the system imploding.
   - Revision 20: no. A pick or an order went live in the folder agents load, as a saved file does today.
   - A and B: yes. Agents load only a release.
14. Nobody deletes a line without knowing why it is there.
   - Revision 20: no. Nothing checked a commit that removes a line.
   - A and B: yes. rulebook refuses one that names no thread.
16. Each part triaged, shaped, and designed before it reaches him.
   - Revision 20: no. He refused it for exactly that.
   - A and B: yes, as this design.
17. One owner of the prompts.
   - Revision 20: no. Its "only the Context engineer changes this repository" had nothing that held it.
   - A and B: yes. rulebook refuses another agent's commit.
34. Today drawn accurately.
   - Revision 20: no. Its drawing of today showed rounds and picks that do not exist.
   - A and B: yes. Today comes from the links and files.

Every other line is yes for all three.

## What each way leaves open

- **A judgment, not statistics.** An experiment of a dozen posts with one reader is his judgment, and costs his reading time.
- **One change, its effect.** A correction counts against each change the session held. Two changes to one file between two corrections are told apart only by their experiments.
- **An ordered change.** What he orders exactly goes live without an experiment, so its effect shows first in real work.
- **One queue.** An orchestrator can't change its own agent file. It files the fault, and waits for the Context engineer.
- **Text outside.** A project's own `Agents.md` still changes without an experiment, so its faults stay outside this repository.
- **A fork's memory.** A forked session keeps the Skills it opened before the fork in their old words.
- **An old revert.** Taking back an old change can conflict with newer ones, and then needs handwork.
- **Old reasons.** 516 of the 698 commits to dotfiles' prompt folders name no thread, so the reason of many moved lines stays unknown.
