IF using remote, production, or staging access:
### Diagnose read-only, then change it under /critical-path
Read logs, status, system information, config files, and read-only database queries until you know the root cause. A restart, a file edit, or a data change is the Owner's call, run with its undo written first.
A secret that stands in an agent session is no Problem, because sessions run on the Architect's own computers and only his agents read them.
Never: print a secret.

IF your work writes anything temporary, such as a clone, a build, a test's home folder, or a script:
### Keep it in `/tmp/<your thread's id>/`, and delete that folder only when you complete the thread
The folder belongs to every agent of the thread, so only the one who completes the thread deletes it, right before that. Evidence the thread names goes on the Board with `--attach`, so it outlives the folder. A program that picks its own temporary folder writes there too when you run it with `TMPDIR=/tmp/<your thread's id>`. The Mac's `mktemp` leaves out `TMPDIR`, so name the whole path, as in `mktemp -d /tmp/<your thread's id>/copy.XXXXXX`. A test run makes one temporary folder of its own and deletes it when it ends, as /write-test says. Work with no thread uses the scratchpad folder Claude Code gave your session.
Example: `git clone <repository> /tmp/th_u433li6gtpsc/app`, and `rm -r /tmp/th_u433li6gtpsc` before `cmod board tasks complete th_u433li6gtpsc`.
