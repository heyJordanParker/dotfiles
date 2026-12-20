#!/bin/zsh
cd "${TMPDIR:-/tmp}"
B=(--board designcheck)
r() { rulebook check --command="cmod board --board designcheck label $1 stage=review" 2>&1 | grep -q require-design-sections-on-review && echo refused || echo passed; }
none=$(cmod board $B tasks create designcheck "Click moves a session to the clicked Mac. Architecture: anyhost's open path calls move." --json | jq -r .task.id)
echo "a Plan with no section, as e1c3cf2 shipped: $(r $none)"
ux=$(cmod board $B tasks create designcheck "Design" --json | jq -r .task.id)
cmod board $B reply $ux "## Module changes
none" >/dev/null
echo "a Plan with only its Module section: $(r $ux)"
whole=$(cmod board $B tasks create designcheck "Design" --json | jq -r .task.id)
cmod board $B reply $whole "## Module changes
none
## Capability changes
none
## UX changes
+ a click on a sleeping session opens it at its prompt
## Architecture
anyhost's open handler resumes in place" >/dev/null
echo "a Plan with all four sections: $(r $whole)"
swapped=$(cmod board $B tasks create designcheck "Design" --json | jq -r .task.id)
cmod board $B reply $swapped "## Architecture
x
## Module changes
none
## Capability changes
none
## UX changes
none" >/dev/null
echo "a Plan with the sections out of order: $(r $swapped)"
