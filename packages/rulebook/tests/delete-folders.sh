#!/bin/zsh
# rm deletes a link and never the folder it points at, so a link counts where it stands, #th_cnc2r5bqvyiv. Each command is only checked, never run.
dir=$(mktemp -d /tmp/delete-folders.XXXX); mkdir $dir/kept; ln -s /etc $dir/link; ln -s $dir/kept ~/Downloads/delete-folders$$
c() { rulebook check --command="$1" 2>&1 | grep -q limit-deletes-to-allowed-folders && echo refused || echo passed; }
failures=0
check() { local found=$(c "$3"); [[ $found == $2 ]] && echo "ok: $1, $2" || { echo "FAILED: $1, $found"; (( failures++ )) } }
check "a link in /tmp to a folder outside it" passed "rm $dir/link"
touch $dir/file; check "a path below a file, as .git/x in a worktree" passed "rm $dir/file/x"
check "links in /tmp, by a pattern" passed "rm $dir/li*"
check "a scratch file" passed "rm $dir/kept/file"
check "a link in Downloads to /tmp" passed "rm ~/Downloads/delete-folders$$"
check "the files behind a link" refused "rm $dir/link/hosts"
check "every file behind a link" refused "rm -r $dir/link/*"
check "the folder behind a link, by a closing slash" refused "rm -r $dir/link/"
check "a folder outside" refused "rm -r /etc/ssh"
check "a folder of the agent's on another computer" passed "ssh devbox rm -rf /tmp/serve-exit /tmp/cmod-restart-probe"
check "a quoted command on another computer" passed "ssh devbox 'cd /srv && rm -rf /tmp/serve-exit'"
check "folders by the start of their name, on another computer" passed "ssh devbox 'rm -rf /tmp/serve-exit-*'"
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
command rm -r $dir ~/Downloads/delete-folders$$
exit $(( failures > 0 ))
