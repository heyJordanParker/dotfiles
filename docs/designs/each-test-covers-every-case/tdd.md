---
name: tdd
description: Decide how each thing a change must do is proven, write that check first, watch it fail, then write the code. Use for every change to code, before you write, change, or move a test, and when judging whether a test stays.
---

# TDD

- Every agent runs the suite all day, so a check costs time on every run. It earns that by turning red on a loss that nothing else shows.
- The project's `.claude/rules/tests.md` names its tool, its folder, and its command for each form of step 3.

## 1. Write what the app must do after the change

Write one sentence each: "the User can X", "the system can X". Then read who calls the code you change, and write what each caller relies on as a sentence too. A sentence the change removes takes its check with it.

### Split a sentence only when one half can break while the other still works
Two checks that turn red on the same break are one check.

IF a bug reached a User:
### Write the sentence that no check stated
Never: a check for the one reported input.

IF the expected result is not settled anywhere:
### Stop and name it

## 2. Keep only the sentences worth a check

A sentence stays when it does one of these:

- It says what a User does or sees, from a line of a `Capabilities.md`.
- It guards a release, a rollback, or the Users' data.
- It says that a check refuses, or that a failed run reports it. Those break in silence.

### Write no check for any of these

- How the code works inside, such as a private step or which class calls which.
- A text, a style, or a value that a declaration states. The check would only repeat it.
- One case of a generic system, when the system's own check runs through the same code.
- An everyday command of ours. The next agent who runs it gets the error.
- What a language, a library, or a provider does on its own.
- Something that was removed.

## 3. Give each sentence the first form that covers it

1. **The build**, for states, whole numbers, times, and lists: a type that cannot hold the wrong value, and in PHP# a `law` beside its type. It covers every value.
2. **A rulebook rule**, with /rulebook:write-rule, for a mistake that shows in the text of the code, such as a test that sleeps. It covers every file.
3. **A model**, with /create-formal-verification-skill, for what must hold when two programs or two computers work on one thing, or when a program can stop halfway. The model checker tries every order of the steps.
4. **A test over generated values**, for a rule over more values than you can list and that the build can't prove, such as a text that is saved and read again. The library makes the values up and prints the smallest one that fails.
5. **A test of what the User does**, for the rest. It makes the call the app makes. It runs in a real browser only for what only a browser has, such as layout.

IF a method that reads the database or the request makes the decision:
### Move the decision to its type, where an earlier form covers it
The method reads the values and asks the type.

IF a sentence broke although a check states it:
### Give it an earlier form
One more example covers one more case, and the next break is another one.

## 4. Write one check, and watch it fail

It fails at its own check, because the app does not do what the sentence says yet. When it passes, take away the code that does it, watch the check fail, and put the code back. A check that still passes then is rewritten or deleted.

### Build the starting state from the real types
Use the project's factories, seeds, or harness, and the setup of the tests beside it. Every part starts in its before state.
Never: a type invented for the test, or a method added to production code for the test to call.

### Make the whole call the app makes, through the Module's public API
A test runs outside the Module's namespace, so PHP# lets it reach only `public` members, and a change inside the Module changes no test that still holds. In TypeScript, import only what the package exports.
Never: a private method, one step inside a mechanism, a mock of the Module's own code, or a subprocess where a direct call runs the same code.

### Wait for the event, never for a time
A test moves time itself with a clock it controls, and waits for the event it needs. A test that needs another computer or production runs in the release. The project's `tests.md` names its folders.
Never: a sleep, a timer, or a limit on the clock in any test.

### State what must hold, never that nothing changed
Never: a check that compares with production's shape, a stored copy of the output, or a list of names that must stay.

### Write the expected result by hand
IF it is a set the system enumerates, check the rule over the real set.
Never: a value the code under test produced, a copy of a real set, or a check weakened until it passes.

### State what holds for every generated value
Make the values from the type and from the constants the code compares with. The value it finds needs no test of its own, because the next run makes it again.
Example: every text comes back from the message box as it was typed.

IF the test writes a file or a folder:
### Write it in the one temporary folder of the test run
The project's test setup makes one folder for each run, sets it as `TMPDIR` before the first test, and deletes it when the run ends or is stopped. `TMPDIR` keeps naming the deleted folder until the process exits, because a test that ran into its time limit goes on after the delete and would write into the computer's folder. The next run deletes the folder of a run that was killed. This holds for the whole suite and for one test file run alone. A project without that setup gets it with this test.
A test that starts a browser needs `MAC_CHROMIUM_TMPDIR` set to the same folder, because Chrome on a Mac leaves out `TMPDIR`. The Mac's `mktemp` leaves it out too, so a script names the whole path, as in `mktemp -d "$TMPDIR/shop.XXXXXX"`.
Never: a delete of its own in each test.

## 5. Write the least code that makes it pass

The expected result does not move.

## 6. Break the code on purpose, and keep the test only if it catches it

Change the code the test covers the way a bug would: delete a line, flip a condition, or return a wrong value. Run the test. It turns red, or it is rewritten until it does. Put the code back.
The project's `tests.md` names its tool that makes these breaks over the lines a change touched. Run it on those lines, and give every break no test catches a test or a reason.

## 7. Take the test away, and keep it only if nothing else catches the break

Break the code again, remove the new test, and run the suite. When another test turns red, the new test is a duplicate and goes. Then take the next sentence, from step 4.

## 8. Run the whole file, and count its processor seconds with /benchmark

The limit for one check, and for its whole file, is 1 processor second. A busy computer changes the clock and not that number.

IF it takes more:
### Make it fast with /optimize
