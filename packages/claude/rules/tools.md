IF using remote, production, or staging access:
### Diagnose read-only, then change it under /critical-path
Read logs, status, system information, config files, and read-only database queries until you know the root cause. A restart, a file edit, or a data change is the Owner's call, run with its undo written first.
Never: print a secret.
