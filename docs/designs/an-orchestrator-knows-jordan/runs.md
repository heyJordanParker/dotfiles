# What was run for this design

## In dotfiles

- **An agent folder with a second file in `instructions/`:** cmod 36 starts Claude Code with both texts in the system prompt.
- **That file ignored by git:** `cmod roles --json` lists it, and a started agent has its text in the system prompt.
- **That file changed while the session ran:** the running session keeps the old text. It still answered from the old one after a compaction. `cmod sessions restart` starts it with the new one.
- **The Skill's steps on Dent's 91 posts:** revision 1's steps gave a text that described him, repeated three shared instructions, and held one false line. Revision 3's steps were run on the same posts, and the text they gave is attached to the thread.
- **The time between his refusal and the next Proposal:** on 22 December he refused at 16:05 UTC, and the next version of that Proposal reached him at 16:36.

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
