# What Jordan asked for, and the part that does it

Part of [the design](design.md). Each of his posts on this, whole and dated, the oldest first. Under each, the part of the design that does it.

## The goal

> oh, one more thing – can we make prompts inside hooks live as actual .md files? that improves versioning significantly (27 August)

`hooks/` holds each program with its prompt as a `.md` file.

> How the F*CK do we create a system I can iterate on without it f*cking IMPLODING? (24 December)

Agents run only released versions, a change is tried on his cases before release, and one change can be taken back.

> I like the overall breakdown we have now: agents (folder based), roles (...) + roles should get frontmatter & everything, rules, Claude.md files, The various extras to Claude.md files – Capabilities.md, UX.md, etc, design files for changes, ADRs for decisions (ideally those should be mostly MY decisions, worded in a clear way (without the swearing but also without chanigng the meaning)), skills, principles (24 December)
>
> setup your versioning too (...) then use this context engineer to iterate on our prompts & rerun old situations from history where our agents failed (...) note: I LIKE my current blocks. (24 December)

Every block has its place in the tree, in infinity's format. A version is a commit on `master`. An experiment reruns the posts agents failed him with.

> also I want to make sure agents do as they're told, exactly in the new setup; make sure you measure that (24 December)

`infinity telemetry prompts` counts per version the posts he corrects for something missed or unasked.

> how does this solve the original problem we're solving which is VERSIONING our prompts & tracking which prompts were active when & how did they affect shit? (27 December)

Versions are commits; `infinity prompts read` gives what a session held at a moment, a plugin's text with its version included; `infinity telemetry prompts` gives the numbers before and after a version, counted in sessions that held the changed file.

## The process

> WHERE DOES MY F*CKING REVIEW & FEEDBACK FIT INTO THIS? I'VE BEE NFUCKING REVIEWING SHIT MANUALLY FOR 2 FUKCING DYAS? (26 December)

> which is for ME to motherfucking steer this with feedback. (26 December)

His correction starts a fault's thread, his unblock runs an experiment, and his pick is released.

> I asked for a MANUAL eval process WITH ME. Not an automated one. An automated one just burned 10 BILLION tokens. (27 December)

No grader, no test suite. He alone judges, on one page.

> and you're not doing this "every night" you're doing this every f*cking time I f*cking unblock you to. ONCE. (26 December)

An experiment runs once per unblock, and nothing runs by itself.

> How the fuck do my notes lead to the next? (...) HOW THE F*CK DO YOU TAKE MY GODDAMN F*CKING OPINION IN F*CKING MIND AFTER THE GODDAMN FACT???? (26 December)

The drafts are committed after his notes, and his notes shape the next proposal.

> THE GOAL IS TO F*CKING TEST MULTIPLE DIFFERENT ANGLES AND MULTIPLE DIFFERENT ***STRATEGIES*** (...) MOTHERFUCKING TOOLS TO HELP AGENTS AFTER THE F*CKING FACT. DIFFERENT F*CKING PROMPT IDEAS. DIFFERENT F*CKING PROMPT STRUCTURE. ACTUAL F*CKING EXPERIMENTS. (26 December)

> I want you to disambiguate the different ideas and principles in every fucking reference, in every fucking idea, and test them separately and mix and fucking match them. (...) Do we always need to run all the fucking sessions? (...) Do they have obvious fucking groups? (26 December)

Each idea runs alone beside today's text, winners are mixed next time, and only the fault's own cases run.

> To test in split tests. Without RULEBOOK obviously. AFTER THAT it can graduate to rulebook (26 December)

A tool is tried as a hook on a draft, and moves to `rulebook/` after his pick.

> I need a coherent fucking proposal. (...) I don't know exactly how the process works. When are you going to run this? Who is going to run this? How much is going to happen? And what the fuck is this going to do? We spent a billion fucking tokens on this with very little fucking show for what are we fucking tracking to make sure that we are actually making progress. (26 December)

The Context engineer runs an experiment when he unblocks it, through infinity. Its proposal names the sessions first: one for each post and each text, such as 12 for two cases and one approved post on four texts, on the subscription. Progress is the numbers per version.

> What are our f*cking METRICS? swearing can't be the ONLY f*cking metric we use for fucks sake. HOW do we track them? (26 December)

> My mood gets bad when agents are f*cking retarded. That's a VERY valuable metric. (...) spending more time is a BAD sign (...) approvals per hour depend on the QUALITY of what I'm approving AND they depend on how much work is currently ongoing (26 December)

Per version: proposals approved at first sight, faults that come back, posts he corrects, swearing, words he gets a day, and approvals per hour beside the work running.

> We have f*cking jarvis deleting instructions left & f*cking right with ZERO f*cking clue why they were there in teh first place. We have no way to track shit. We have no observability. (26 December)

A commit that removes a line has to name that line's thread. `git blame` leads from each line to his post.

> I need you to desing a process & a board where we can track our instructions; we need to be able to triage, prioritize & organzie this work (26 December)

The `instructions` channel, one thread per fault.

> f*ck that. We don't hardcode max numbers for shit. (27 December)

No maximum stands anywhere. Each proposal says why it runs the number it runs.

> I want the FULL fcuking proposal to have been traiged, shape,d and designed. Not half-f*cking assed. (27 December)

This design, shaped against two fresh ways in ways.md.

## Ownership

> And let the context engineer own the f*cking prompts. (26 December)

> How the fuck do we do ownership when this is not fucking centralized? (26 December)

Only the Context engineer commits to `instructions`, and rulebook refuses anyone else.

## Where it lives

> No, dotfiles is not where those should live. (...) Otherwise the dotfiles agent owns our instructions & creates all kinds of noise. (26 December)

> I want to centralize our agents, skills, setup in one place / the machinery behind everything shouldn't be in the same repository (26 December)

> No. Most of those are PART of our instructions. (...) we have ONE motherfucking repo for whatever RUNS our setup (...) SOMETHING needs to take the f*cking prompts & get CLAUDE to motherfuckign follow them / we have ONE OTHER repository with JUST the isntructions & specific configuration / our machinery supports OVERRIDES (...) those overrides might live inside the individual projects or in the centralized proejct (or both) – that's up for shaping (26 December)

`instructions` holds every prompt, our checks, hooks, scripts, and configuration. infinity runs them. Overrides stand in `projects/` and `devices/` here, and infinity also reads a project's own `.agents/`, so both.

> sure, create the board & an empty instructions repo; keep it private & set it up on my github too (just call it instructions & don't be cute) (26 December)

The repository exists, private, on his GitHub.

> This is a harness agnostic setup. It can't have Claude.md files / also we're NOT using f*cking ALLCAPS. In anything. / We're using Agents.md (& our other md files normally) (27 December)

`Agents.md`, `Skill.md`, and no word in capitals. Only infinity knows a harness.

> principles are not a core root concept (...) principles are a subfolder in skills (27 December)

> agents shouldn't need to list f*cking pricniples in a system WE are designing (27 December)

`skills/principles/<name>/Skill.md`, loaded as any Skill is, listed nowhere.

## This plan

> I'm designing a new project that's supposed to be f*cking empty. There shouldn't be ANYTHING to delete from it. And you're not touching other shit for this plan. (27 December)

It adds folders and files to `instructions`, and changes nothing else.

> what happened to that plan? is it this plan? (27 December)

Yes: `infinity prompts release` and `revert` replace `profile release` and `profile rollback`.

> this is you saying "until we update the software, the old software will run"; no shit (27 December)

The downsides are only real ones.

> Rejected. This is lying and not precise. (27 December)

The drawing shows today from the links and files themselves.

> I don't even f*cking know if this is a tool, does it have a separate repo, a cli? how the f*ck is it organized? (26 December)

A repository, infinity's commands, one Skill, and the Board.

> And fix your OWN instructions. You treat agents as if they're idiots & overprompt like crayz. (26 December)

The checks sit in rulebook, and the Skill says only what an agent can't work out.
