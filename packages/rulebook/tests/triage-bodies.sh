#!/bin/zsh
# A thread filed at triage names its Source, Problem, Module, Capability, User, and Done when.
cd "${TMPDIR:-/tmp}"
r() { rulebook check --command="$1" 2>&1 | grep -q require-sections-in-triage-bodies && echo refused || echo passed; }
L='--label stage=triage'
echo "a body with only its Problem: $(r "cmod board tasks create cmod 'The sidebar is blank.' $L")"
echo "a body with every line: $(r "cmod board tasks create cmod 'The sidebar is blank.

Source: x
Problem: x
Module: ui
Capability: A person can see every session.
User: a person
Done when: x' $L")"
echo "a body with only its Problem, for its filer: $(r "cmod board tasks create cmod 'The sidebar is blank.' $L --for \$CLAUDE_CODE_SESSION_ID")"
echo "an ask to another project: $(r "cmod board tasks create cmod 'Need x.' $L --for abc")"
echo "a thread filed at backlog: $(r "cmod board tasks create cmod 'x' --label stage=backlog")"
