---
name: architecture-review
description: Review a whole repository's architecture quality, as ponytail's audit does, from measured structure: code smells, import cycles, stability, change coupling, and public API surface. Ranked findings in plain words, each with a concrete case, plus the baseline of each measure. Changes nothing. Use when the Architect or an Agent asks for an architecture review, or before a measure becomes a rulebook rule.
---

# Architecture Review

- It copies ponytail's `/ponytail-audit` whole: map first, look, check each finding, then report ranked findings with concrete cases. It looks at measured structure instead of bugs and load.
- A number is a lead, never a finding. A lead becomes a finding only with its cost on this code: the change it makes harder, the bug it hid, or the two files that must change together and why. A threshold with no measured baseline proves nothing, so the report gives the baseline that a later rulebook rule needs.
- A Module is a package its build tool declares, a Cargo crate, a package.json, a composer.json, or a folder holding a Module.md. Only our code counts: files git tracks, minus vendored paths and outside packages.

## 1. Install what the measures need

`command -v qlty || brew install qltysh/tap/qlty` installs qlty, which the Brewfile also lists. `npx -y` fetches dependency-cruiser on first use. The scripts beside this file need only `python3`.

## 2. Map first

Review what the person names, a folder or the whole repository. Read the README, the build config, and each Module's CLAUDE.md, Module.md, and Capabilities.md. Trace the main flows end to end, and say which parts you did not read.

## 3. Measure every check

Run each command from the repository root, and keep its command and its counts for the baseline table:

- Code smells, in a throwaway clone so the repository gets no qlty files: `copy=$(mktemp -d) && git clone -q --depth 1 "file://$PWD" "$copy" && cd "$copy" && qlty init --yes --skip-plugins && RUST_MIN_STACK=536870912 qlty smells --all --sarif`, with a large stack because a big C file overflows the default one, with qlty's defaults: boolean logic, nested control flow, parameters, returns, function and file complexity, identical and similar code.
- Public API surface, cycles between Modules, and stability: `python3 <this folder>/graph.py .`, which counts each Module's exported declarations, finds cycles, and lists each dependency on a less stable Module.
- File-level import cycles and orphans in JavaScript and TypeScript, once per Module with its own tsconfig.json: `npx -y -p dependency-cruiser -p typescript@6 depcruise --config <this folder>/depcruise.cjs --ts-config <Module>/tsconfig.json --output-type json <Module>`. `no-circular` counts the cycles that exist at runtime, and `no-circular-types` the ones only types close. An unresolved import of one of our own files breaks the measurement, so fix the command until only runtime modules, such as `bun:sqlite`, and declared type packages stay unresolved.
- Change coupling: `python3 <this folder>/coupling.py .`, code-maat's coupling over the last year.

IF a language here has no tool that reads it, such as C:
### Write "not measured: <the language>" in that row
A missing tool is installed, never reported as unmeasured.

## 4. Turn leads into findings

- Read the code behind each lead. Keep it only with a concrete case: "changing X here forces Y there", "this cycle means neither Module ships alone", "these two files changed together in 40 commits because Z".
- Rank by cost: what blocks change or hides bugs first, size and taste last.
- Propose the smallest fix, deleting first, per /principle-good-architecture-deletes. Name the Module that owns each fix.
- Generated, test, and fixture code is a lead only when people edit it by hand.

## 5. Report

Plain words, short sentences. Open with `What this repository does:` in two sentences.

Then the findings, numbered across groups, at most 20:
- **Must fix:** a cycle or coupling that blocks independent change of a Critical Path.
- **Should fix:** duplication that must change together, a Module whose surface or complexity makes it hard to change.
- **Nice to have:** the rest.

Template:
  3. **<the problem in a few words>** (`<path>`)
     - **What this is:** <the Module and what it does>
     - **Problem:** <the measure, and its concrete cost on this code>
     - **Fix:** <the smallest change, and the Module that owns it>
     - **If we skip it:** <what gets slower or breaks>

Then the baseline, one row per check:

Template:
  | Check | Command | Count | Worst cases |
  |---|---|---|---|
  | Code smells | `RUST_MIN_STACK=536870912 qlty smells --all --sarif` | <per smell> | <top 3 paths> |
  | Public API surface | `graph.py .` | <per Module> | <largest 3> |
  | Module cycles and stability | `graph.py .` | <cycles, breaks> | <each> |
  | File import cycles | `dependency-cruiser` | <cycles, orphans> | <top 3> |
  | Change coupling | `coupling.py .` | <pairs, across Modules> | <top 3 pairs> |

End with `Verdict:` in one line, and `Not checked:` for each part you did not read.
