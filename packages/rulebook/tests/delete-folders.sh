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
check "a folder in the Mac's own temporary folder" passed "rm -rf /var/folders/ab/cd12/T/library-abc123"
check "the same folder by its real path" passed "rm -rf /private/var/folders/ab/cd12/T/library-abc123"
check "a file in /var/tmp" passed "rm /var/tmp/build.log"
check "a program's cache beside the temporary folder" refused "rm -rf /var/folders/ab/cd12/C/com.apple.Safari"
check "a path that leaves the temporary folder" refused "rm -rf /var/folders/ab/cd12/T/../C/com.apple.Safari"
check "folders by the start of their name, in the Mac's own temporary folder" passed "rm -rf /var/folders/ab/cd12/T/library-*"
check "a pattern in /tmp" passed "rm -rf /tmp/shop-*"
check "a folder whose name only starts like a temporary one" refused "rm -rf /var/tmpfiles/x"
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
command rm -r $dir ~/Downloads/delete-folders$$
exit $(( failures > 0 ))
