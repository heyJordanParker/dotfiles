---
name: check-proof
description: Decide whether finished work gives the User what the design promised, and accept it or send it back. Use when a builder says its work is done.
---

# Check the proof

The builder checked its work with /prove, and answers for it. You are the safety net behind it, so you read its proof and use the work once, and go through nothing a second time.

## 1. Read the proof for one thing
Does it show, after the last change, that the Architect or the User now has what was asked for? A proof that leaves out a part of the request goes back.
Never: a claim accepted with nothing shown.

## 2. Use the work in the builder's worktree once as the User, at the point you doubt, or where a fault would hurt most

IF the design changes what a User sees or does:
### Check every line of its UX on the work

## 3. Decide

IF it is good:
### Accept it with `cmod board label <thread> verdict=accepted`, and mention its builder
The push check reads only this label, set by you while the thread is at `stage=verify`. The builder then brings the branch to the development branch, and completes the thread.

IF all that the Architect asked for in the thread is there:
### Tell him with /present

IF something is missing:
### Label it `verdict=rejected`, name each miss in a reply, and hand the work back to the same builder

IF the same kind of miss comes back a second time:
### Have its cause found with /debug before another fix
It can also stand in the design or the brief.
