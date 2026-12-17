#!/usr/bin/env python3
"""Change coupling from git history, computed as code-maat's coupling analysis is, as JSON.

Usage: coupling.py <repository> [--since 1.year]
code-maat's defaults: a file needs 5 revisions, a pair 5 shared revisions and 30 percent
coupling, and a commit touching more than 30 files is ignored. Coupling is the shared
revisions over the average of the two files' revisions.
"""

import itertools
import json
import sys
from collections import Counter
from pathlib import Path

from ours import git, modules, our_files, owner

MIN_REVS, MIN_SHARED, MIN_DEGREE, MAX_CHANGESET = 5, 5, 30, 30


def main():
    root = Path(sys.argv[1]).resolve()
    since = sys.argv[sys.argv.index("--since") + 1] if "--since" in sys.argv else "1.year"
    files = our_files(root)
    ours = set(files)
    mods = modules(root, files)
    log = git(root, "log", f"--since={since}", "--no-merges", "--numstat", "--format=@%H").decode(errors="replace")
    commits, current = [], None
    for line in log.splitlines():
        if line.startswith("@"):
            current = set()
            commits.append(current)
        elif line and current is not None:
            parts = line.split("\t")
            if len(parts) == 3 and parts[2] in ours:
                current.add(parts[2])
    commits = [c for c in commits if 0 < len(c) <= MAX_CHANGESET]
    revs = Counter(f for c in commits for f in c)
    shared = Counter(pair for c in commits for pair in itertools.combinations(sorted(c), 2))
    pairs = []
    for (a, b), n in shared.items():
        if n < MIN_SHARED or revs[a] < MIN_REVS or revs[b] < MIN_REVS:
            continue
        degree = round(100 * n / ((revs[a] + revs[b]) / 2))
        if degree >= MIN_DEGREE:
            pairs.append({"a": a, "b": b, "shared": n, "degree": degree,
                          "same_module": owner(a, mods) == owner(b, mods)})
    pairs.sort(key=lambda p: (-p["degree"], -p["shared"]))
    print(json.dumps({"commits": len(commits), "since": since, "coupled_pairs": len(pairs),
                      "across_modules": sum(1 for p in pairs if not p["same_module"]), "pairs": pairs[:50]}, indent=1))


if __name__ == "__main__":
    main()
