#!/bin/zsh
# rm deletes a link and never the folder it points at, so a link counts where it stands, #th_cnc2r5bqvyiv. Nothing is deleted.
zshenv=${0:A:h:h:h}/zsh/.zshenv; hook=${0:A:h:h:h}/agents/hooks/mark_agent_commands.py
dir=$(mktemp -d /tmp/delete-folders.XXXX); mkdir $dir/kept $dir/bin; ln -s /etc $dir/link; ln -s $dir/kept ~/Downloads/delete-folders$$
print '#!/bin/sh\necho deleted' > $dir/bin/rm; cp $dir/bin/rm $dir/bin/trash; chmod +x $dir/bin/*
print "source $zshenv; path=($dir/bin \$path); rm /etc/hosts" > $dir/script
# What the rule says, and for a command on this computer then what our rm says when the Hook marked it. Both programs rm hands a path to are stand-ins that only print.
marked() { print -r -- "$1" | jq -Rc '{session_id: "agent", tool_input: {command: .}}' | python3 $hook | jq -r .hookSpecificOutput.updatedInput.command; }
runs() { env -u CODEX_THREAD_ID -u AGENT_COMMAND CLAUDE_CODE_SESSION_ID=${session:-agent} "$@" zsh -fc "source $zshenv; path=($dir/bin \$path); $command" 2>&1; }
says() { local found=$(runs); [[ $found == *'is outside the folders an agent may clean'* ]] && echo refused || { [[ $found == *deleted* ]] && echo passed || echo "neither: $found"; } }
c() {
  rulebook check --command="$1" 2>&1 | grep -q limit-deletes-to-allowed-folders && { echo refused; return }
  [[ $1 == ssh* ]] && { echo passed; return }
  local command=$(marked "$1"); says
}
# Eight cases run at once, and each writes its line to a file of its own.
cases=0; mkdir $dir/lines
report() { [[ $3 == $2 ]] && echo "ok: $1, $2" || echo "FAILED: $1, $3"; }
start() { "$@" > $dir/lines/${(l:3::0:)cases} & (( ++cases % 8 )) || wait; }
check() { start check_case "$@"; }
check_case() { report "$1" $2 "$(c "$3")"; }
unmarked() { start unmarked_case "$@"; }
unmarked_case() { local command=$2; report "$1" passed "$(says)"; }
check "a folder in a variable that mktemp made" passed "d=\$(mktemp -d $dir/x.XXXX); rm -r \$d"
check "files a loop names" passed "for n in 1 2; do rm $dir/\$n; done"
check "a file outside in a variable" refused "d=~/some-file; rm \$d"
check "a file outside beside a temporary one" refused "rm $dir/kept/file ~/some-file"
check "a file outside in a shell the command starts" refused "zsh -c 'source $zshenv; d=/etc/hosts; rm \$d'"
check "a program in place of our rm" refused "exec rm $dir/file"
check "a file outside, by a strict shell" refused "set -u; rm ~/some-file"
check "a script the command runs" passed "zsh $dir/script"
unmarked "a command a person types with !" "rm ~/some-file"
session=other unmarked "a command a person types with ! in a session an agent started" "export AGENT_COMMAND=agent; rm ~/some-file"
check "a link in /tmp to a folder outside it" passed "rm $dir/link"
touch $dir/file; check "a path below a file, as .git/x in a worktree" passed "rm $dir/file/x"
check "links in /tmp, by a pattern" passed "rm $dir/li*"
check "a scratch file" passed "rm $dir/kept/file"
check "a link in Downloads to /tmp" passed "rm ~/Downloads/delete-folders$$"
check "the files behind a link" refused "rm $dir/link/hosts"
check "every file behind a link" refused "rm -r $dir/link/*"
check "the folder behind a link, by a closing slash" refused "rm -r $dir/link/"
check "a folder in the Mac's own temporary folder" passed "rm -rf /var/folders/ab/cd12/T/library-abc123"
check "the same folder by its real path" passed "rm -rf /private/var/folders/ab/cd12/T/library-abc123"
check "a file in /var/tmp" passed "rm /var/tmp/build.log"
check "a program's cache beside the temporary folder" refused "rm -rf /var/folders/ab/cd12/C/com.apple.Safari"
check "a path that leaves the temporary folder" refused "rm -rf /var/folders/ab/cd12/T/../C/com.apple.Safari"
check "a folder whose name only starts like a temporary one" refused "rm -rf /var/tmpfiles/x"
check "rulebook's old session records" passed "rm -r ~/.local/state/rulebook/sessions"
check "the other files rulebook keeps" refused "rm -r ~/.local/state/rulebook"
check "another program's data beside it" refused "rm -r ~/.local/state/anyhost/folders"
check "a folder outside" refused "rm -r /etc/ssh"
check "a folder of the agent's on another computer" passed "ssh devbox rm -rf /tmp/serve-exit /tmp/cmod-restart-probe"
check "a quoted command on another computer" passed "ssh devbox 'cd /srv && rm -rf /tmp/serve-exit'"
check "folders by the start of their name, on another computer" passed "ssh devbox 'rm -rf /tmp/serve-exit-*'"
check "a folder in the Mac's own temporary folder, on another computer" passed "ssh studio 'rm -rf /var/folders/ab/cd12/T/library-*'"
check "a file in /var/tmp, on another computer" passed "ssh devbox rm /var/tmp/build.log"
check "a program's cache, on another computer" refused "ssh studio rm -rf /var/folders/ab/cd12/C/com.apple.Safari"
check "a folder outside, on another computer" refused "ssh devbox rm -rf /srv/shop"
check "one folder outside among others, on another computer" refused "ssh devbox rm -rf /tmp/serve-exit /srv/shop"
check "a project folder, on another computer" refused "ssh devbox 'rm -rf ~/Developer/shop'"
check "a path that leaves /tmp, on another computer" refused "ssh devbox rm -rf /tmp/../srv/shop"
check "a path that leaves /tmp behind a pattern, on another computer" refused "ssh devbox 'rm -rf /tmp/a*/../../srv'"
check "a path that leaves /tmp by braces, on another computer" refused "ssh devbox 'rm -rf /tmp/a{,/../../srv}'"
check "all of /tmp, on another computer" refused "ssh devbox rm -rf /tmp"
check "everything in /tmp, on another computer" refused "ssh devbox 'rm -rf /tmp/*'"
check "a path nobody can read from the command, on another computer" refused "ssh devbox 'rm -rf /tmp/\$name'"
check "paths another command lists, on another computer" refused "ssh devbox 'ls -d /srv/* | xargs rm -rf'"
check "a path from the folder it runs in, on another computer" refused "ssh devbox rm -rf serve-exit"
wait; cat $dir/lines/*; failures=$(cat $dir/lines/* | grep -c '^FAILED')
command rm -r $dir ~/Downloads/delete-folders$$
exit $(( failures > 0 ))
