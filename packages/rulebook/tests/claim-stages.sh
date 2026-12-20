#!/bin/zsh
# A claim and a started stage go together, #th_f3tcraranbm2. th_aq5fhosamody sat at todo when this test was written.
cd "${TMPDIR:-/tmp}"
c() { rulebook check --command="$1" 2>&1 | grep -q require-claims-on-board-work-stages && echo refused || echo passed; }
echo "a bare claim on a todo thread: $(c 'cmod board tasks claim th_aq5fhosamody --lease 1h')"
echo "stage=build and the claim in one command: $(c 'cmod board label th_aq5fhosamody stage=build && cmod board tasks claim th_aq5fhosamody --lease 1h')"
echo "a claim on a thread at build: $(c 'cmod board tasks claim th_f3tcraranbm2 --lease 1h')"
echo "stage=release, the claim, and complete: $(c 'cmod board label th_aq5fhosamody stage=release && cmod board tasks claim th_aq5fhosamody && cmod board tasks complete th_aq5fhosamody done')"
