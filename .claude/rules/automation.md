---
paths:
  - "scripts/**"
  - "tests/**"
  - "packages/agents/hooks/**"
---

### Keep automation runtime stdlib-only
The automation runtime is Python stdlib-only under the system `python3`. Dev tooling such as pytest and ruff lives in the uv-managed `.venv` and is never imported at runtime.

### Use `scripts/sync.py` as the maintenance entry point
`scripts/sync.py` is the one maintenance entry point: restow every package and regenerate the Hook wiring. It is idempotent. Never duplicate its steps elsewhere.

### Make a sync step rebuild, never report
Every step in `scripts/sync.py` rewrites its artifact from source. A step that prints that an artifact is stale leaves the work to a human who will not see the line.

### Run Hook tests from the repo root
Run the Hook tests with `uv run pytest tests/hooks` from the repo root.

IF starting a multi-commit session:
### Run `scripts/sync.py` up front
Run `python3 scripts/sync.py` once up front. The pre-commit Hook reruns it on every commit and rewrites `settings.json`/`config.toml` to canonical form; if they were not canonical when you committed, the rewrite leaves them dirty after the commit lands.

IF changing where a Hook fires:
### Edit `BINDING` and sync
Edit the Hook's `BINDING` and run `sync.py`. Add `roots: "all"` when the Hook must hold in every profile config root, not the default one alone.
Never: hand-edit the generated regions, in `settings.json`, in a profile's `settings.json`, or in `config.toml`.

IF renaming or deleting a wired Hook:
### Unwire it, then delete it
Set its `BINDING` events to `{}` and run `sync.py`, then delete the file and run `sync.py` again. A running Claude session reloads its settings when they change, so it drops the Hook before the file goes. A file deleted while still wired blocks every tool call.

IF adding or changing a test under tests/:
### Earn the test with a demonstrated failure
This Rule replaces /pragmatic-engineering's one-test-per-new-logic step in this repository. A new test is legal in exactly three cases: it fails against a demonstrated bug before the fix, it covers a new branch in a shared library under packages/agents/hooks/lib/, or it is the crash contract picking up a new hook. Never write a test from the implementation it tests. A test generated from the code encodes the code, bugs included. Gate behavior beyond one blocking and one allowing case per surface does not get tests.
