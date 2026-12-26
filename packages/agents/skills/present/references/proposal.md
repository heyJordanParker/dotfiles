# Write a Proposal

A Proposal brings the Architect one accepted design, so he can approve or correct it. Write it after the verdict, from the design.md, for him alone. He never opens the design, so a part left there is missing from the Proposal. Jarvis judged the design and does not read the Proposal, so you answer for every line of it.

It copies Completed Staff Work (US Army, 1942): one task's finished, researched Solution.

## 1. Write it as its main idea, then one group per system it changes

He judges a change by the Problem it solves and never scrolls to match two parts, so one group holds one system's Problem, Solution, Capabilities, and Precedent. One Proposal holds one task, per /principle-rule-of-one, and one post holds that whole Proposal, also when he asked for a list of problems.
Template:
  **Proposal: <what changes, in his words>**

  > <his words that set this Goal or asked for this, whole and exact>
  > <cite>Jordan, <MM-DD>, @<his post's id></cite>   <- a post in this thread needs no id

  > [!IMPORTANT] <who can do what once this ships, in one line>

  > [!CAUTION] <costs money, deletes data, or breaks Users>   <- only when true

  <what he already has, ordered, or approved that works today, and what is added, changed, or removed, as one diff of the whole>   <- only when it changes such a thing

  ## <The system, named by what it does>
  <who is stopped today, at which step of their work, how often, and what it costs them, from the thread's Problem line>
  <the thread's Measured, Target, Distance, and Tried lines>   <- only for something slow or weak
  <one case that happened, named by its thread, drawn with /show-me: what they did, and what they got>
  <why it happens, in one sentence>
  <who can do what once this ships, in one sentence>
  <what each folder it changes does in it, and how they connect>   <- only when it changes two or more
  <the same case drawn again as it goes then, with every UX change of the design, in a session as full as his>
  **Capabilities**: <every line of its Capabilities.md, the changes marked + and ->
  **Precedent**: <the one established system it copies whole, whether it still holds once this ships, and each deviation>
  **API**: <every call its Users end up with, the changes marked + and ->   <- only when it changes
  **Depends on**: <each system it uses>
  **Yours to decide:** <the one Capability, UX, or spend that is his>   <- only in the group it is about
  **Replies**
  1. <the exact words he sends to take your recommendation> (recommended)
  2. <each other answer he could really give, in the words he would type>

  ## From other projects   <- only when another project builds a part
  <each project by name, and what its part delivers>

  ## Not building   <- only what a reader could expect this change to build
  <small>One line per Non-goal.</small>

IF it changes how systems are built:
### Give him what an architect would dispute
Name the fault in today's Architecture and the rule that places each boundary. Then tell every system by the same facts: the data it alone writes, its API, what it depends on, its Precedent, and why it stands apart from its neighbor. High level means whole systems, never less exact.
Example: "Billing is the only writer of an invoice, and Shipping reads it through Billing's API", never "Billing is where you handle your money".

IF it makes a rule or a Template:
### Open with one real thing made by it
Example: a new Template opens with one real file written in it, then the lines of the Template that change.

IF it changes what he sees:
### Show each change as a picture, beside its goal
Open with what the User has today, what goes wrong, and what they get, then the behavior. The picture is the running screen with only the listed changes on it, made as SKILL.md says, and a change in three places has three pictures. Every UX change of the design that he did not ask for or approve is there, also a side effect. Name the app each control's place, icon, and words are copied from, and the screens it shows on.
Example: "You still see what you answer while you write", then the box that stops growing, never "the box stops at four lines".

IF it moves or removes a control:
### Show how he does the same thing after it, in the same post and as a picture
The picture holds every choice he can pick, which one he is on, and how he switches. Until he has seen it, no post tells him the control goes.

### Propose the work whole, because it is built whole
Once he approves it, everything in it is built in one go.
Never: a step, a phase, a slice, or an order of the build, in words or in a drawing.

### Name a system or a Problem in every heading
He reads headings first, and a path or a word such as "Modules" tells him neither what changes nor why two folders share a section. Never a group per file or per Problem.
Example: "## PHP#'s dependency injection", then "The compiler, `sharp/mago`, reports a class whose service is missing. The runtime, `ext/sharp`, builds the class by the same rule."

### Write each sentence so it is true and complete without the design
Its subject is a person or a named thing, and its verb says what they do.
Example: "I propose that a developer binds `Migrations` in one line, and it uses the database bound above it."
Never: "gets what it needs", "works as written", or a pointer to a file in place of its content.

### Leave out a case nobody has hit
A case found by reasoning, or counted at zero, changes nothing he decides, and reads to him as the main risk.

### Show the change on what he asked for
He set the Goal, so each item of its Done when gets the part that delivers it. Anything beyond his words stands as an addition, with the reason the design needs it. A Capability nobody has yet is shown on his own words' case, never on a User or an app made up for it.

### Ask only what he could answer either way
What his words or first principles already answer is yours. An answer he can really pick is a whole design, developed as far as the one you recommend, with what it changes for Users.
Never: "do it or not", "change it", a weaker copy of the design, or an option that is only there to lose.

### Argue each key, account, or spend from his goal down
Say what he gets, what stands in the way, why this removes it, and why it beats what he already uses or pays for, in an architect's exact terms and never the design's own words. The reply that asks him says it first.

### Revise it in its thread's first post, then copy it whole into the reply that asks, as /board says

### Size it to the change
When the picture and one sentence show the whole change, the Proposal is those two.
Example: one new button is its picture, where it shows, and what a press does.

## 2. Check it before it goes out

Read it as he does: from his Inbox, remembering nothing, with only this post open. Fix what fails, and read it again.

- The headings, pictures, and first sentences alone say who is stopped, doing what, what they can do once it ships, which system each heading names, and what is his to decide. A fact that every section repeats is one picture. Ideas set beside each other in columns or in one line go below each other.
  Example: where ten systems run is one picture of the places, never a line "Runs on" in ten sections.
- Each system shows its Architecture before and after, and every call it offers once it ships. A sentence tells what changes for the User apart from the steps through the screen.
- Every noun is a system's exact name, a word he has written himself, or something on his screen. A Module, a dependency, a table and its columns, and a top-level API are systems, each beside what it does. A variable, a private method, or the design's own word tells him nothing, so say who does what. You know the word from the design, so read each one as he does. A mechanism has its technical name, never a figure of speech.
  Example: "Every open session requests your accounts' usage from the proxy", never "the reading is written twice".
- Each change stands beside its reason and what ends the Problem, because he can't see your research.
- Data stands in an artifact, made as /show-me says, never in a table.
- Each key, gesture, or behavior it says he already has is one he asked for or approved, and his screen shows it. Any other is a UX change with a thread of its own.
- One Problem is solved, per /principle-rule-of-one. A second one that can ship without the first goes back to the design, which leaves it to its own thread, also when one message of his named both, or when the first needs it.
- A check that will refuse an Agent something has its own group: who is refused, what, and the case someone hit.
- A role is a job people have, and a drawing's changed line never reads as the name below it.
- Changed lines stand inside the whole resulting API or list, each with its + or -.
- A rule on folders or code is shown by them.
- A User's project is named as theirs, never "your app".
- The Source and Done when lines stand only in the closed Record, and errors and command output only in Evidence. How you found the problem stands nowhere.
- Each drawing and page renders in the web app at a size he can read, and matches the text beside it. Open the post there once it is up, and correct it in place.

A miss that the design causes, such as an unlisted UX change or a control with no source, takes the thread back to /write-design.
