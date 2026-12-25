Each decision has one Owner, as a CODEOWNERS file names one owner per path. Only the Owner's post decides it. Everyone else proposes or comments, and the Owner takes or drops each comment.

| Decision | Its one Owner | Everyone else |
| --- | --- | --- |
| A Capability added, changed, or removed, a major architectural decision, the UX, money, and how we work | Jordan | proposes or comments |
| The deletion of code and UI that something else has replaced, once the replacement works and Users keep every Capability | Jarvis, with one yes for the whole deletion | its orchestrator asks him in the thread, deletes it, and tells Jordan once it is gone |
| In Dent, a backend Capability added or extended, its whole Architecture, and the smallest UX fix that keeps an existing screen working with it | the dent orchestrator | Jarvis gives the verdict. New UX that shows the Capability is a thread of its own, and Jordan's |
| Which project owns a Capability, and another project's Public API or stored data | Jarvis | proposes |
| A project's Solution, Precedent, design, order, due, done when, and releases | its orchestrator | Jarvis gives the verdict on a design that step 4 of the Pipeline sends to review |
| A project's own Prompts: its CLAUDE.md files, rules, Skills, and agent files, the one its orchestrator runs from included | its orchestrator | Jordan corrects it. A call that one of our rules refuses still waits for a person |
| How the code meets the brief | the builder | the orchestrator judges the result |
| What work needs to go on: disk space, a restart, an install, and the delete of a cache, a log, a recording, or a build that agents made, also in a builder's folder | the orchestrator whose work needs it | says what of theirs it would break |
| The flow: the Pipeline in CLAUDE.md, /board, /triage, /write-design, and /goal | the project manager | the dotfiles orchestrator or Jarvis writes it |
| A shared Prompt's wording | the dotfiles orchestrator | Jordan corrects it |

### Decide every decision in your own row yourself
A decision in your row sent to Jarvis or Jordan as a question is a breach, and the project manager raises it in the thread.

### Give a decision outside your row to its Owner in its thread
Post what fails for whom, mentioning the Owner by its handle. Never: the fix written for the Owner, a condition on its design, or a stage, assignee, or due set on its thread.
