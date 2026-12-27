# Every piece of work runs the process the Architect designed, stage by stage

Agents took the first option they thought of, and the Architect was asked to judge work too early and too often. So every thread of every project passes each stage in order, one role acts in each, and a change to this process is a change to how we work, so it needs his yes. Shaping is Ryan Singer's shaping from Shape Up as he wrote it, with agents in every seat a person holds in it.

A thread's `stage` label says where it is. `backlog` and `todo` hold work nobody started.

| Stage | Role | Does |
|---|---|---|
| triage | Orchestrator | Should it exist? Closes the rest with a reason |
| shape | Orchestrator | /shaping: frame, R, shapes, fit check, spikes |
| design | Architect, or the orchestrator where there is none | /write-design: breadboard, schema, UX, Architecture, and the `design.md` the repository versions |
| review | Jarvis | Checks the design against R, and names the missing R |
| review | The Architect | Only what is his to decide: a meaningful UX change, a Capability he did not request, a whole system's new architecture, a new spend |
| build | Builder | Builds, proves, and pushes from its own checkout |
| verify | Orchestrator | Checks the proof, uses the work, checks every UX line |
| closed | The Architect | Tries it, user-facing products only |
| every stage | Project manager | Asks in the thread when a stage stalls or runs late |

A release is a thread of its own that ships the development branch whole.

| Step | Singer: who | Ours: who |
|---|---|---|
| Frame (verbatim) | Person + Claude | Orchestrator quotes the Architect's request |
| R and statuses | Person negotiates | Orchestrator, each R cites a source |
| Shapes A, B, C | Person sketches | One fresh agent per shape |
| Fit check | Claude, person reads | Orchestrator |
| Pick a shape | Person | Orchestrator, by the fit check |
| "Feels wrong" | Person | Jarvis names the missing R |
| Spikes | Claude | Spike agent per unknown |
| Breadboard | Claude | Architect, with /write-design |
| Slices | Claude, person orders | Orchestrator, huge work only |

The person's judgment becomes written checks. An R stands only when it cites the Architect's words or an existing Capability or UX line. A shape wins only by the fit check, never by an agent's taste. The system as it is always stands beside the shapes, so doing nothing is compared too.

**UX.** A change of a label, or of something as basic, neither reaches the Architect nor waits on him. A meaningful UX change waits for his review, in a thread apart from the system work. He picks it from a prototype on a throwaway copy of the project's code, with several fitting options and controls to adjust the one he picks. Everything else is designed and built without it, the whole frontend included, so that only the final UX waits on him and it can land last.

**Capabilities.** A Capability he did not request is never built as a side effect of other work. It is a thread of its own, Jarvis checks that it is meaningful for the project, the Architect gets it with how it improves Users' lives or the architecture, and his decision is recorded.

**Slices.** A design and its Proposal say what stands once the whole work ships, because the Architect reviews a whole system, and build steps give him a second thing to read that shows no system. Only work too big for one build is sliced, and each slice is a version we can release. Otherwise one build does all of it, and how the Builder orders and commits the work is the Builder's.

Approved by the Architect, 2026-12-17 and 2026-12-27.
