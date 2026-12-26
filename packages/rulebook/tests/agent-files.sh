#!/usr/bin/env zsh
# A rule finds an agent's declarations in .agents/agents, as one file or a folder, before .claude/agents.
source "${0:A:h}/run-folder.zsh"
d=$(mktemp -d) && cd $d && git init -q && mkdir -p .agents/agents/folder .claude/agents
echo '---\nreadonly: true\n---' | tee .agents/agents/file.md .agents/agents/folder/AGENT.md .agents/agents/moved.md .claude/agents/old.md >/dev/null
echo '---\ndescription: x\n---' | tee .agents/agents/writer.md .claude/agents/moved.md >/dev/null
r() { printf '{"hook_event_name":"PreToolUse","session_id":"t","agent_id":"a1","agent_type":"%s","tool_name":"Bash","tool_input":{"command":"touch x"},"cwd":"%s"}' $1 $d | rulebook hook PreToolUse 2>&1 | grep -q block-writes-by-readonly-agents && echo refused || echo passed }
for a in file folder moved old writer; do echo "a write by $a: $(r $a)"; done
rm -r $d
