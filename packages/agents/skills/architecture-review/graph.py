#!/usr/bin/env python3
"""Each Module's public API surface, its dependency cycles, and its stability, as JSON.

Usage: graph.py <repository>
A Module is a package its build tool declares (Cargo.toml, package.json, composer.json)
or a folder holding a Module.md. Instability is Robert Martin's: outgoing over all.
"""

import json
import sys
from pathlib import Path

from ours import PUBLIC, modules, our_files, owner


def cycles(mods):
    index, low, stack, on, found, counter = {}, {}, [], set(), [], [0]

    def visit(node):
        index[node] = low[node] = counter[0]
        counter[0] += 1
        stack.append(node)
        on.add(node)
        for dep in mods[node]["deps"]:
            if dep not in index:
                visit(dep)
                low[node] = min(low[node], low[dep])
            elif dep in on:
                low[node] = min(low[node], index[dep])
        if low[node] == index[node]:
            group = []
            while True:
                top = stack.pop()
                on.discard(top)
                group.append(top)
                if top == node:
                    break
            if len(group) > 1:
                found.append(sorted(group))

    sys.setrecursionlimit(10000)
    for node in mods:
        if node not in index:
            visit(node)
    return found


def main():
    root = Path(sys.argv[1]).resolve()
    files = our_files(root)
    mods = modules(root, files)
    surface = {name: 0 for name in mods}
    unowned = 0
    for path in files:
        pattern = PUBLIC.get(Path(path).suffix)
        if not pattern:
            continue
        name = owner(path, mods)
        if name is None:
            unowned += 1
            continue
        try:
            text = Path(root, path).read_text(errors="replace")
        except OSError:
            continue
        surface[name] += sum(1 for line in text.splitlines() if pattern.match(line))
    incoming = {name: 0 for name in mods}
    for module in mods.values():
        for dep in module["deps"]:
            incoming[dep] += 1
    rows = []
    for name, module in sorted(mods.items()):
        out, inc = len(module["deps"]), incoming[name]
        rows.append({"module": name, "dir": module["dir"], "public": surface[name],
                     "out": out, "in": inc, "instability": round(out / (out + inc), 2) if out + inc else None})
    stability = {r["module"]: r["instability"] for r in rows}
    breaks = [{"module": name, "depends_on": dep, "instability": stability[name], "dep_instability": stability[dep]}
              for name, module in mods.items() for dep in module["deps"]
              if stability[name] is not None and stability[dep] is not None and stability[dep] > stability[name]]
    print(json.dumps({"our_files": len(files), "modules": rows, "cycles": cycles(mods),
                      "stability_breaks": breaks, "source_files_outside_modules": unowned}, indent=1))


if __name__ == "__main__":
    main()
