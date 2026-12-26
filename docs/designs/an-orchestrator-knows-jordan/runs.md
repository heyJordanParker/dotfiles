# What was run for this design

## In the real conversations of Dent and PHP#

Ten answers he refused between 23 and 25 December were written again with Opus, twice with a text and twice without. Each ran in a copy of the conversation that wrote it, cut at the minute his post arrived, with the project's code and the Board as files. The text was written only from what he had posted by then.

A second Opus saw his refusal and the two answers, in both orders, and did not know which had the text.

- **Preferred:** 22 judgments with the text, 10 without.
- **Still holding what he refused:** 11 of 32 with it, 15 of 32 without.
- **By case:** the text won every judgment in three cases, lost every one in one, won three of four in two, and split two evenly.
- **The case it lost:** a PHP# Proposal he called a "mess of meta commentary". Neither answer said plainly what the proposal was.
- **Left out:** two of the ten, because their copies loaded about 40,000 tokens of conversations that held over 350,000.

An earlier test gave the agent only his post and no conversation. It preferred no text, 13 to 5. An orchestrator always has its conversation, so that test does not show how one works.

Eight answers are few, and nobody checked the judge by hand.

## The same answers, after each agent checked its own draft

The 22 to 10 above did not hold. The same eight answers were written again by agents that also had to check their draft against his posts before they sent it. Every text was compared, blind and in both orders, with answers written without one.

- **The text of revision 6, written once:** preferred 17 times, and the others 15. What he had refused still stood in 14 of 32 with it, and in 14 of 32 without.
- **That text, written again after each eight of his later posts:** preferred 10 times, and the others 14. It still stood in 18 of 24, against 12 of 24.
- **The text of revision 7, one section for each system:** preferred 36 times, and the others 28. It still stood in 34 of 64, against 33 of 64.

By case, the text of revision 7 won all 8 judgments in one, 7 of 8 in another, and lost all 8 in a third. In the third it named the limits of SvelteKit against PHP#'s present backend, which he had said is not fixed.

- **Explaining what he knows:** 10 of 16 answers with the text of revision 7, and 10 of 16 without.
- **Asking what he had settled:** 7 of 16 with it, and 6 of 16 without.

So no text changed how often he would refuse. Most of these agents opened the file with all his posts, also when they had no text, so this test can't show what a text does for an agent that no longer has them.

The texts of revision 7 had 8,191 to 9,615 characters where the step allowed 8,000, so the step now counts them.

## In dotfiles

- **An agent folder with a second file in `instructions/`:** cmod 36 starts Claude Code with both texts in the system prompt.
- **That file ignored by git:** `cmod roles --json` lists it, and a started agent has its text in the system prompt.
- **That file changed while the session ran:** the running session keeps the old text. It still answered from the old one after a compaction. `cmod sessions restart` starts it with the new one.
- **The Skill's steps on Dent's 91 posts:** revision 1's steps gave a text that described him, repeated three shared instructions, and held one false line. Revision 3's steps were run on the same posts, and the text they gave is attached to the thread.
- **The time between his refusal and the next Proposal:** on 22 December he refused at 16:05 UTC, and the next version of that Proposal reached him at 16:36.

## The refused post, written again

On 22 December at 16:36 UTC the totalrecall orchestrator sent the third Proposal he refused. It was written again eight times with Opus, from what the orchestrator had at that minute: its shared instructions of today, its file, the design, and the thread up to his last post.

- **The text about him:** two versions were written by /know-jordan's steps, from the 15 posts he had written there by then. They have 6,648 and 5,046 bytes. Both say that he set the purpose of branched histories, and that an orchestrator shows the mechanism and never the purpose.
- **Without the text:** 4 of 4 open with the purpose, such as "You get one answer to each post, from one Jarvis". He had called that obvious 30 minutes earlier, in the same thread.
- **With the text:** 4 of 4 open with the change, such as "I propose that each Board thread belongs to one branch, and that the agent's main session checks every Board call its branches make against that."
- **Length:** 689 to 826 words without it, and 507 to 618 with it.

It is one post of one project, and the author of this design compared the openings.

## In totalrecall

It ran the same kind of text, which stood after the history and not among the instructions.

These numbers are a first sign and no proof:

- Four refused posts are a small sample, and the wording under test was changed after its faults were seen in the same four.
- A second Opus marked the faults, and nobody checked its marks by hand.
- An earlier test on six Dent questions was built wrong. Its numbers are void, and none of them stands here.

- **More is known after each rewrite:** written 12 times over from Dent's history, it held 13% of what he later expected at the first version, and 39% at the last.
- **A larger limit knows more:** 38% at 8,000 bytes, and 31% at 4,000.
- **Posts leave out how the architecture changes** in 34% with the text and 47% without it. So the text does not fix this one.
- **Fewer posts explain his own system to him:** three refused posts were written again eight times each way. 46% did it with the history alone, and 8% with the text.
- **A post from before he had objected** did it in 88%, with and without the text. The text holds only what he has shown.
