# What was run for this design

## How `time` counts

`bash -c 'time -p <command>'` counts the programs a command starts, also two at once: 0.40 for two runs of 0.20. It misses two kinds of work, so /benchmark names both:

- **A server's:** it shows 0.00 for `rulebook check`, and 0.06 for a list of cmod's sessions that took 1.6 seconds. The wait for that server counts by the clock, so the slow list stands at 1.6.
- **A lost child's:** on macOS a helper's work is gone once its parent is killed, or replaces itself with `exec`. One calculation of 0.23 processor seconds counted 0.02 that way.

## When a program or a test hangs

At a load average of 295, a program that only calculates gained processor time in each of 8 looks, 2 seconds apart, and one that waits for input gained none. The longest wait for a working server seen so far is 107 seconds, for `rulebook check`, so a program's hang is called after 10 minutes.

A single test gets its answer sooner. In Bun, with its limit of 5 seconds, three tests that wait for an event nobody sends failed after 5 seconds each. So did a correct test of 1 processor second, which took 45 by the clock at a load of 254. The second run, all at once with 2 minutes, passed that test and failed the other three together after 120 seconds.

## A hang that comes and goes

[anyhost's CI](https://github.com/heyJordanParker/anyhost/actions/runs/44888334951) hit one on 21 November. Its limit is 90 seconds for each test, and the same commit ran twice on Linux:

- **First run:** the test of `anyhost new` after a laptop sleeps was stopped at 90 seconds.
- **Second run:** it passed in 12.6 seconds, and the release went out with the bug in it.
- **The other tests:** 94 of them took over 1 second. Their median time was the same in both runs, within 2 percent. That test was 7.1 times slower in the first.
- **Two shorter tests were slower in the first run too:** one of a move that waits failed after 15.8 seconds and then passed in 0.9, and one of cmod's devices passed in 1.5 and then in 0.4.

So its second time, far under the limit, already showed that the computer was not the cause.

A busy Mac looks different. At a load near 200, two correct tests of 1 processor second each took 7.2 and 17.7 seconds by the clock, so under a limit of 5 seconds both stay past it.
