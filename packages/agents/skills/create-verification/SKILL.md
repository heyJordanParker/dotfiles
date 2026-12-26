---
name: create-verification
description: Give a repository its own verify skill, which starts its app and uses it the way a User does, or bring an old one back in line with the app. Use when a project has none, when it no longer fits the app, and when its checks are slow.
---

# A project's own verify skill

It stands in the project, at `.claude/skills/verify/`, and is read by an agent that never saw the app, in the middle of other work. Nobody has to ask how to try the product again.

## 1. Learn the app from its code

Find out how a User reaches it, such as a web page, a command, or an app. How it starts, with its ports, data, and login. What the repository already has to drive it. Whether two copies can run at once: when they can't, the skill says so, and never drives a copy somebody uses.

## 2. Write the skill

`SKILL.md`, with `name: verify` and a description that names the app, holds:

- **Start:** the one command that brings it from nothing to usable, with its data, and the sign that it is ready.
- **Check:** one read-only command that says this copy is the right one, and healthy.
- **Drive:** the commands that use it, by names a User sees or that are stable in the code, never by position. /test-website and /test-app hold the tools.
- **Show:** where pictures and results are saved. Each shows the action and what came of it, on the User's own way through the app.
- **Stop:** ends only what this run started, by its process id, and leaves the results.
- **Time:** each command writes its work and its waits, as /benchmark counts them, to one log, and stands in the skill with its limit from /optimize.

## 3. Map what the app can do

`features/README.md` lists one file for each capability, the ones a User pays for first. Each says what it is, how a User gets there, how to drive it, and what is there in the end when it worked. [An example](references/feature-map-example/README.md) shows the shape.

## 4. Run it, whole

Start, check, drive one capability, look at the result, stop, and see that the result is still there. What never ran is a draft. When you tried it somewhere other than its real place, list what that place did for you.

## Bring an old one back in line

### Compare the map with the code, then drive every Capability once

IF a description is wrong:
### Fix it in the map

IF the skill can't drive something:
### Fix the skill

IF the app has a fault:
### File it with /triage, and never write it into the map as normal

IF a command takes longer than its limit:
### Find its cause with /optimize
