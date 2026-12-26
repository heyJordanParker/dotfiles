# What went wrong with our tests

Read from the git history of every project with tests, from 1 August to 26 December 2026, and from the suites as they stand on 26 December.

## Suites deleted whole, because their tests held how the code was built

- Dent, 18 November, 742 files: "The old suite tested Dent's plain-PHP shape", so moving to PHP# meant "porting tests case by case instead of moving code".
- Dent, 26 December, 1,328 files: 3,403 tests "slowed every run, held Pest and PHPUnit in the app, and kept PHP# on an old version".
- Constructor, 15 December, 31,147 lines: 919 tests in about 107 s, and "every deploy waited on it".

## Tests deleted because they catch no bug

- Dent, 7 December, 124 tests that "assert a mock was called, a command string, a copy of the code, a trivial return, or a duplicate".
- anyhost, 10 December, 451 tests down to 207. Coverage went from 90.7% to 90.6%, so 244 tests repeated others. Several "failed at random on GitHub's runners".

## Checks that refused every change

- Dent, 16 December: three checks compared the API with production's and refused any change to it. Jordan: "our API is not fixed & that's a retarded check."

## Correct tests that fail on a busy Mac

Twelve commits in five projects between 22 and 26 December fix a test that failed because it measured the clock or waited a fixed time: one in cmod, one in cmod-web-ui, seven in cmod-claude-code, two in constructor, and one in rulebook. On 26 December, 78 test files across eight projects still sleep or set a timer, 37 of them in cmod.

## Suites made to fit their time by splitting files

Constructor split, re-timed, and re-packed its test files in about twenty commits from 13 to 15 December, then deleted the suite. cmod split its slowest files on 15 and 24 December. A split spreads the same work over more processors, and the work stays.

## The same bug fixed again and again

cmod fixed "a message enters a session once" on 17, 23, 24, and 25 December, with eleven tests added, each of the one order of events its bug had.

## Suites that grow back

Nine projects fixed 1,591 bugs in the 14 days before 26 December, and their suites grew by 1,820 tests. Constructor's suite holds 203 test files again 11 days after its deletion, most of them added one by one with a fix.
