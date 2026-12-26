---
name: write-test
description: "Write one test that states a Capability the app has and goes red when the app stops doing it: real types in the starting state, the call the app makes, an expected value written by hand. Use before writing or editing a test."
---

# Write Test

- A test states one Capability the app has, per /principle-rule-of-one, and fails when the app stops doing it.

## 1. Read what the test will call
Search for the callers of the code under test and read one caller, to see the call the app makes. Read the test file beside it for the setup it already uses.

IF the code does not exist yet:
### Write the test against the call and expected result the change requires
That is the contract until the code exists.

IF the code is what is broken:
### Fix the code
A test is not a fix for a defect.

IF an existing test states the opposite:
### Treat that test as wrong
It records what the code did, not what the app must do.

## 2. Create the starting state
Build it from the real types, through the project's factories, seeds, or harness, in the shape production stores. Every part starts in its before state.

### Reuse the setup the neighbouring tests use
Never: a type invented for the test, a method added to production code for the test to call.

IF the test writes a file or a folder:
### Write it in the one temporary folder of the test run
The project's test setup makes one folder for each run, sets it as `TMPDIR` before the first test, and deletes it when the run ends or is stopped. `TMPDIR` keeps naming the deleted folder until the process exits, because a test that ran into its time limit goes on after the delete and would write into the computer's folder. The next run deletes the folder of a run that was killed. This holds for the whole suite and for one test file run alone. A project without that setup gets it with this test. A test that is stopped halfway never reaches its own delete, and a folder left behind slows every program that runs in the computer's temporary folder.
A test that starts a browser needs `MAC_CHROMIUM_TMPDIR` set to the same folder, because Chrome on a Mac leaves out `TMPDIR`. The Mac's `mktemp` leaves it out too, so a script names the whole path, as in `mktemp -d "$TMPDIR/shop.XXXXXX"`.
Example: a Bun project makes the folder in a file its `bunfig.toml` names under `preload`.
Never: a delete of its own in each test.

## 3. Make the call
Make the call the app makes, in this process.

### Exercise the whole path the app takes
Never: a private method, one step inside a mechanism, a subprocess where a direct call runs the same code.

## 4. Check the result
Write the expected value by hand.

### Check a value that changes when the app stops doing what the test says
Never: a value the code under test produced, a check weakened until it passes.

IF the expected result is a set the system enumerates:
### Check the rule over the real set
Never: a copy of that set kept by hand in the test.

## 5. Run it, and count its processor seconds with /benchmark
The limit for one test, and for its whole file, is 1 processor second. A busy computer changes the clock and not that number.

IF it takes more:
### Make it fast with /optimize
