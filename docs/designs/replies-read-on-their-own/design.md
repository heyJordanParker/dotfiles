# Jordan understands a reply from the reply alone

## Problem
Jordan reads replies from about 20 agents, and has to ask what they mean (#th_zrbnptbna4dr). From 12-17 to 12-23, 165 of his posts corrected how something was written, answered, asked, or presented. One agent sorted them by hand, and one post can count twice. Each correction costs him a round.

> I want our cc skill udpated obviously but I generally want to stop the communication & processes be so half-assed all the time
> <cite>Jordan, 12-23</cite>

> Your language should make it f\*cking obvious what the STATE of the issue is. WILL means planned, approved work. ARE means current state. WERE means previous state. CAN or I propose means proposed work.
>
> Communicate f\*cking properly. Everyone.
> <cite>Jordan, 12-23, #th_6d2qg3adyoy7-4heqpj</cite>

Our own shared lines order each failure:

| What he got | The lines that ask for it |
| --- | --- |
| Names he has never seen, 57 posts: "what the fuck is "compaction staging"??" | communication.md orders exact names from the code, and forbids "a term followed by an explanation of it" |
| Replies about the agent, 49 posts: "a f\*cking diary" | communication.md and /board put his words, a response, and the state of the work into every section |
| Questions that are loaded, fake, already answered, or not his, 38 posts: "why the f\*ck do I have fuckign FAKE F\*CKING CHOICES" | /present's template asks for "each other answer he could really give" on every Proposal, also when there is one design |
| Proposals that don't show what changes, 30 posts: "COMPARED TO F\*CKING WHAT?" | communication.md asks for the difference, and /present forbids "what it replaces" |
| Things he never said, chose, or did, 13 posts: "I didn't take any f\*cking answer" | communication.md has the agent check the code, and never his words |

More bans did not stop this. communication.md holds 14 "Never" lines and /present 15. The bans on essays and diaries stood while he corrected essays and diaries. Decision 0003 measured the same: a list of 20 banned shapes made replies worse.

## packages/claude
### Capabilities
none
### Precedent
Barbara Minto's Pyramid Principle, which communication.md names today: the answer first, then one group per idea. It still holds for the whole file. Deviation: the verbs for state, the exact quotes, and the links are Jordan's own orders.
### API changes
communication.md is written new around its reader. The whole text is [communication.md](communication.md), 8,923 characters. The parts that turn an order around:
```diff title="rules/communication.md"
- ### Call things by their exact names from code, Domain.md, or the Architect ...
- Never: ... a term followed by an explanation of it ...
+ ### Use names he already has, ... and say what everything else does
+ ### Say each change as today, then after
+ Say what a person does or sees today, what they do or see after, and what that gives them.
- Copy the words of his you respond to into a `>` quote ... and write your response directly under it.
+ Copy the words a section answers into a `>` quote at its top ... The answer adds what he does not know yet.
+ Related ideas, such as a fact and its reason, stand on lines of their own with no empty line between them ...
+ A table holds only numbers he compares across rows, as /show-me says.
```
The last two are orders of his that stood in no shared text: "One idea. ONE PARAGRAPH" and "AN EXPLANATION OF WHY that is IS A SECOND F\*CKING IDEA" (12-13), and "No f\*cking tables" (12-19).

It is for what he reads: "A post to an agent gives it the exact names, calls, and paths its work needs".

[His four words for the state of work](https://github.com/heyJordanParker/dotfiles/commit/54ed5b4) stand in it as they are live. One sentence is new there: a line of `Capabilities.md` says "can" for what works today, so a proposed one carries its `+`.

Of its 14 "Never" lines, 3 stay, each for one thing that came back: work that "lands", the list at the end, and "My last command was wrong".

collaboration.md names a part that can not be done yet "in its topic's section", and no longer "under its quote".

prompt-writing.md sent every Prompt through the rules for Jordan. Agents read Prompts, so it says what they need:
```diff title="rules/prompt-writing.md"
- Prompt text follows every Rule in communication.md, short direct sentences first.
+ Give it the exact names, commands, and paths its step needs, in whole, plain sentences that keep a Rule with its reason.
```
### Depends on
/present, /show-me, and the Principles it names, as today

## packages/agents
### Capabilities
```diff title="packages/agents/Capabilities.md"
+ A person can understand a reply from the reply alone.
```
### Precedent
Completed Staff Work, which /present names today, and Linear for /board. Both hold unchanged.
### API changes
/present shows the difference in place, and asks him only what is open:
```diff title="skills/present/SKILL.md"
- Never: what the post is, what it replaces, how it differs from an earlier revision, ...
+ What differs from what he uses or last approved shows as a diff or `<ins>` and `<del>` ...
-   2. <each other answer he could really give, in the words he would type>
+   2. <another design he could really pick>   <- only when a second one serves Users
- The Architect corrects or approves it.
+ The Architect corrects or approves it, so **Replies** holds only the words that approve it.
```
The ban on "do it or not" and "change it" stays. In #th_bmezrsjpshqe-31rmpj he refuses a list of choices on a Proposal with one design. In #th_a2fcilq7wtid-3672pj he keeps the one press that approves, and refuses the one that corrects: "I correct by replying to hte message".
/board leaves the shape of an answer to communication.md:
```diff title="skills/board/SKILL.md"
- Answer by topic, one section each: his words on it as quotes, the answer, where that work stands, and its thread. ...
+ Answer every request of his on this thread's work by topic, as communication.md says. A topic adds where its work stands, and its thread, only when he asked for that work.
- Never: a bare yes or no, a tag in the first post, ...
+ Never: a bare yes or no in place of the words that approve the design, a tag in the first post, ...
```
So a single design carries one reply, the words that approve it, in /present and on /board alike.
/principle-own-the-outcome sends other work an agent notices to /triage, and no longer to "a list at the end of the reply", which he refused in #th_7pkkw6clfizj-46qkpj.

Every changed line of all seven files stands in [changes.diff](changes.diff), and that text is what gets pushed.
### Depends on
packages/claude

## Overlaps
- How an answer is shaped stood in communication.md and /board. communication.md owns it now.
- #th_zd7qmisi7owe changes two blocks of communication.md: the line on proposing Solutions, and the one on sending a presentation again. Both stand here as they are today, so its change goes on top. /principle-own-the-outcome is changed here, so that design no longer has to.
- His order on the verbs is live since #th_elaacw7i5phg, so it is no part of this Proposal.

## UX changes
- A reply uses words he has. Anything else is said by what it does for a person.
- A Proposal shows what he has today beside what he can get.
- An answer to a question holds the answer, and a report on the work only when he asked for that work.
- A Proposal with one design offers only the words that approve it, and a second answer appears only for a second real design.

A whole answer he got, and the three lines of a Proposal he asked about, each stand beside the same by the new text in [replies.md](replies.md) and in the thread's first post.

## Architecture
1. One Precedent for a reply, Minto's, and one for a Proposal, Completed Staff Work. Both stand today.
2. Both still hold for their whole file.
3. From first principles, a reply needs one thing: a reader who has seen nothing else can follow it. The text starts from that reader, and each rule gives its reason from there.
4. Today's text worked against that, because it asked for exact names first. That order turns around.
5. Each question has one place: communication.md for what a reply says, /present for the shape of a Proposal or a report, /board for where it is posted.

Every session loads communication.md. It grows from 7,500 to 8,923 characters, about 400 tokens a session.

### Rejected
- A check that finds unknown words in a reply. He ruled out scripts that read what an agent says.
- One more ban for each kind of correction. The table above shows how those did.

## Verification
- `rulebook check` on the changed files reports no error, and no project with a Board channel gains one.
- The audit's table names, for each line of today's communication.md, the line that holds its meaning. Two meanings are changed on purpose: exact names, and the response under each quote. Two lines are gone: a ban on paragraphs of one length, and the example of the sync script.
- Its output is seen in every reply to Jordan. His posts of the first full day after the push are read against the five rows of the Problem's table, with a count for each. It holds when none of the five comes back from a session that loaded the new text.

## Done when
- Jordan approved the Proposal.
- The new text is on `master`, and no two shared lines on replies disagree.
- His posts of the next day are read against the five rows, and he has the result in this thread.

## Revisions
1. The first design.
2. Posts between agents keep exact names. The Problem has five kinds, and two real replies stand in it.
3. The files revision 2 missed.
4. The examples are whole, with his quotes and his correction. The first post is a Proposal written to him, with all four UX changes.
5. A fact and its reason stand on two lines, as he ordered, and tables hold only numbers. The first post has no table, and its examples say proposed work as proposed.
