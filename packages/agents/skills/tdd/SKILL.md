---
name: tdd
description: Build a change one Capability at a time, each with a test that fails first. Use for every change to code that runs in a product, and before you write or edit a test.
---

# Test first

A test states one thing a User can do, and fails on the day the product stops doing it.

## 1. List what the User can do after the change, one sentence each
Add what they could do before and must keep, which you find by reading who calls the code you touch. A sentence that a test already states needs no new one.

IF the change removes a Capability:
### Delete its test

## 2. Take one sentence, and write its test
It holds the starting state from real types, through the setup the tests beside it use, then the call the product itself makes, then the result you expect, written by hand.
Never: a test of a step inside the code, of a mistake an agent made, or of one input out of many. One test at the core of a System covers its cases.

IF the test writes a file or a folder:
### Write it in the one temporary folder of the test run
The project's test setup makes one folder for each run, sets it as `TMPDIR` before the first test, and deletes it when the run ends or is stopped, also for one test file run alone. `TMPDIR` keeps naming it until the process exits, because a test past its time limit goes on writing after the delete. The next run deletes the folder of a run that was killed. A project without that setup gets it with this test.
A test that starts a browser sets `MAC_CHROMIUM_TMPDIR` to the same folder, because Chrome on a Mac leaves out `TMPDIR`. So does the Mac's `mktemp`, so a script names the whole path, as in `mktemp -d "$TMPDIR/shop.XXXXXX"`.
Example: a Bun project makes the folder in a file its `bunfig.toml` names under `preload`.
Never: a delete of its own in each test.

## 3. Watch it fail at its own check

IF it passes at once:
### Take away the code that makes it pass, see it fail, and put the code back

## 4. Write the least code that makes it pass
Never: the expected result changed to fit the code.

IF a test, or its whole file, takes more than 1 processor second, counted with /benchmark:
### Make it fast with /optimize before you go on
A busy computer changes the clock, and not that number.

## 5. Run the file when all of them pass, then the whole suite once
