#!/bin/zsh
# Mail names a Board thread only by its tag, #th_7j5ex4cajth7.
cd "${TMPDIR:-/tmp}"
s() { rulebook check --command="cmod sessions send 0ab74aa1-6e4f-497f-bb21-98e89a26d0ce $(printf %q "$1")" 2>&1 | grep -q block-board-threads-in-mail && echo refused || echo passed; }
m() { printf '%s' "{\"tool_name\":\"SendMessage\",\"tool_input\":{\"to\":\"project-manager\",\"message\":$(jq -Rn --arg t "$1" '$t')},\"cwd\":\"/tmp\"}" | rulebook hook PreToolUse 2>&1 | grep -q block-board-threads-in-mail && echo refused || echo passed; }
echo "cmod sessions send naming #th_7j5ex4cajth7: $(s 'Both changes are in review, see #th_7j5ex4cajth7.')"
echo "SendMessage naming #th_7j5ex4cajth7: $(m 'Both changes are in review, see #th_7j5ex4cajth7.')"
echo "cmod sessions send naming th_7j5ex4cajth7 bare: $(s 'Both changes are in review, see th_7j5ex4cajth7.')"
echo "SendMessage naming 6649fe37-h4y bare: $(m 'The tick lives in 6649fe37-h4y.')"
echo "cmod sessions send naming @th_7j5ex4cajth7: $(s 'Both changes are in review, see @th_7j5ex4cajth7.')"
echo "SendMessage naming @6649fe37-h4y: $(m 'The tick lives in @6649fe37-h4y.')"
