# The process Jordan designed on 2026-12-17

The proposal Jordan answered, rev 4 of 2026-12-17, whole, then his answers on its Design stage the same morning.

## Proposal rev 4 (open in Jordan's inbox): Agents run Ryan Singer's shaping as written, with agents in the person's seats and more reminders

Goal: Agents build what you asked for without you re-steering them.

Jordan's request (2026-12-17): "make sure we're not losing the shaping essence from the original skill and the precedent; we're just changing actors (people -> agents) and adding more specific questions/edge cases and steps to our SOP so agents have better reminders. also show me the flow of shaping, modeling, etc draw them for me here in separate UML diagrams"

Jordan earlier (2026-12-17): no human in the loop for shaping. Shaping is the agents' discovery stage. It fights tunnel vision and agentic bias by weighing several perspectives and options: add, remove, refactor, or rewrite; which system Precedent; which project builds the Capability. Jordan reviews later. His stage list: triage, shape, design, review, build, release, closed ("still not complete but a better starting point").

### Problem 1: Agents take the first option they think of
One agent picks one path and builds it. It rarely asks whether to add, remove, refactor, or rewrite, which system Precedent to copy, or which project should own the Capability. Jordan catches the wrong path in review, after the work is done.
Our /shaping, /modeling, /slicing Skills copy Ryan Singer's shaping skills (github.com/rjs/shaping-skills) almost line for line. In them a person negotiates the requirements and picks the shape, so shaping waits on Jordan. Today /shaping says: "Collaborative Shaping with the Architect" and "R is negotiated with the Architect, never auto-filled by you."

Solution: Agents run Singer's shaping steps unchanged, and only the person's seats move to agents. Precedent: Ryan Singer's shaping skills for Claude Code, from Shape Up.
Every step, table, and rule stays: frame, requirements (R), shapes, binary fit check, spikes, breadboard, slices, and the hook (sync_shaping.py) that keeps the documents in sync. Only who does each step changes:

| Step | Singer: who | Ours: who |
|---|---|---|
| Frame (verbatim) | Person + Claude | Orchestrator quotes Jordan's request |
| R and statuses | Person negotiates | Orchestrator, each R cites a source |
| Shapes A, B, C | Person sketches | One fresh agent per shape |
| Fit check | Claude, person reads | Orchestrator |
| Pick a shape | Person | Orchestrator, by the fit check |
| "Feels wrong" | Person | Jarvis names the missing R |
| Spikes | Claude | Spike agent per unknown |
| Breadboard | Claude | Architect (/modeling) |
| Slices | Claude, person orders | Orchestrator, huge work only |

The person's judgment becomes written checks. An R stands only when it cites Jordan's words or an existing Capability or UX line. A shape wins only by the fit check, never by an agent's taste. CURRENT, the system as it is, is always a column, so doing nothing is always compared.

Reminders against the ways agents fail, written into every shaping.md:
Questions every shaping answers:
1. Add, remove, refactor, or rewrite?
2. Which one system Precedent?
3. Which project builds the Capability?
Default boundaries (X):
- X1 No R without a quoted source (no unrequested Capabilities)
- X2 No R for a case we never hit
- X3 The shaped R list is frozen; a change goes back to shaping.md
- X4 The simplest shape that passes every R wins
- X5 Every UX R must pass /principle-only-excellent-ux
- X6 The fit check names the Problem the request solves

### Problem 2: Jordan reviews too early and too often
In Singer's process the person approves every R and picks the shape. Jordan asked to review later, so shaping needs nothing from him.
Solution: Jordan reviews only when a Capability or UX line changes, and tries user-facing work at the end. Each stage is a `stage` label on the Board thread, and one role acts in it:

| Stage | Role | Does |
|---|---|---|
| triage | Orchestrator | Should it exist? Closes the rest with a reason |
| shape | Orchestrator | /shaping: frame, R, shapes, fit check, spikes |
| design | Architect | /modeling: breadboard, schema, UX, Architecture |
| review | Jarvis | Checks the design against R; names missing R |
| review | Jordan | Only when a Capability or UX line changes |
| build | Builder | Builds, proves, pushes from its own checkout |
| release | Orchestrator | Uses it, checks every UX line, releases |
| closed | Jordan | Tries it, user-facing products only |
| every stage | Project manager | Asks in the thread when a stage stalls or runs late |

### Problem 3: Work gets cut into pieces far too small
Every piece of work is sliced today, even small ones. Agents can carry much bigger work, so small slices only add hand-offs and review rounds.
Solution: One design ships whole, and only huge work is sliced, each slice a version we can release. Precedent: Singer slices only when implementation order is needed, and every slice ends in demo-able UI.
Flow: Breadboarded shape -> Fits one build? yes (most work) -> one build, one release. no (huge work) -> Slice 1 releasable version -> Slice 2 releasable version -> ...


## Jordan's answers, 2026-12-17

> stage 3 is Design
> 
> design has an optional slicing step
> 
> the design's goal is to produce a final design.md file - the one we will store in our repos & version
> the design's goal is also to produce the various artifacts for review - UX changes need my review & I should have a deliverable to review; that deliverable will try to reuse a throwaway copy of the project's code but add the design on top with several fitting optiosn for me to pick for + various toggles & controls so I can not only pick the basic shape but tweak it to my liking & give that to the agent (this needs a design prototype skill or something so we can tweak this process alone)
> 
> basically this step will turn the requirements into an actual design like slicing does but without the slicing part most of the time AND create a predictable deliverable AND create the outputs we need to finalize it
> 
> the UX part is of course not a blind & stupid process - we want to bother with it only if it atcually changes something meaningful in the UX; if there is no UX work or if we're changing basic stuff like labels & whatnot, I shouldn't be bothered OR become a blocker for them (be very careful when I become a blocker; we don't wnat me to be the bottleneck)
> 
> also, strategically, work should be split into UX & system work - with me being able to block UX work & reviewing it in batches when I'm here and the system work that enables it should only need me to request the capability change or approve it if itdidn't come from me
> 
> (tagging threads & you verifying tagged stuff will be a good chunk of implementing this later)
> 
> does thi smake sense & any quesitons?

> 1. Does UX work wait for your batch review, or does it ship unless you block it?
> yes, it does wait for my review (and it's not "batch" review; I CHOOSE to review in baches but that's not part of the process in any shape - how I act is not orchestrated & not hardcoded in the process)
> 
> the basic project organziation needs to be done in such a way that UX work will not block much - our splits should be done in such a way that the only thing I approve is the final UX & the rest of the system is already designed and implemented (this isn't a backend/frontend split - the FULL frontend work should also be done architecturally & structurally to the point where only the UX is left untouched; our architecture should also support that so UX can land dead last without blocking any meaningful frontend work)
> 
>   2. Where is the line for "meaningful UX change"?
> yeah, what you propose is fine
> 
>   3. Does Design replace Modeling as well as Slicing?
> sure, why not
> 
>   4. When an agent proposes a capability change you didn't request, does your approval block that system work?
> when an agent proposes a capability change we need to be smart
> if the capability change comes as a side effect of ANOTHER change that's already in motion, it gets triaged & logged separately and processed as a separate task altogether
> if the capability chagne is already a separate task (due to the above or just good planning), then I should be presented with the capability change & how does it improve our users' lives or our architecture (this should be in the inbox for me & you should be overviewing it and making sure my decisions are recorded and that the capability change is meaningful for the project; just basic common sense & big picture context should be a loose filter)
> 
> 
> 
> <cite>Jordan, 2026-12-17</cite>
