---
name: critical-path
description: Make a risky step safe before you take it. Use before a deploy, a change to production or its data, a delete, a paid run, and before you change a file that 20 or more others use.
---

# A risky step

The step is yours to take.

IF it spends money the Architect has not approved:
### Ask him first

## 1. Find every user of what you change
Look in the code, the jobs, the other projects, and the stored data.

## 2. Write down how you take it back, and try that way where you can

IF it is a deploy:
### Name the version to return to

IF it changes data:
### Make a copy just before

IF it deletes something:
### Prove from its log and its callers that nobody reads it

## 3. Try it small, and look at what came out
Use one item, one machine, or one minute of a paid run.

IF the business pays for the run, such as training a model on a rented machine:
### Judge what its cheapest part produces before you pay for the rest
Write in the thread what the last run produced, what this one changes, and why that gives a better result. A run that ends with no error can still produce nothing anyone can use. When the cheap part fails as the last run did, stop, and change the work first.

IF it changes many items:
### Change 20 first

## 4. Take it, and look at the result as its User
Post in the thread what you ran and what it shows.

IF a guard refuses the step:
### Find the reason for the guard, and never go around it

IF you find files or locks you don't know:
### Leave them, because they are another agent's work
