#!/bin/zsh
# rm deletes a link and never the folder it points at, so a link counts where it stands, #th_cnc2r5bqvyiv. Each command is only checked, never run.
dir=$(mktemp -d /tmp/delete-folders.XXXX); mkdir $dir/kept; ln -s /etc $dir/link; ln -s $dir/kept ~/Downloads/delete-folders$$
c() { rulebook check --command="$1" 2>&1 | grep -q limit-deletes-to-allowed-folders && echo refused || echo passed; }
failures=0
check() { local found=$(c "$3"); [[ $found == $2 ]] && echo "ok: $1, $2" || { echo "FAILED: $1, $found"; (( failures++ )) } }
check "a link in /tmp to a folder outside it" passed "rm $dir/link"
check "links in /tmp, by a pattern" passed "rm $dir/li*"
check "a scratch file" passed "rm $dir/kept/file"
check "a link in Downloads to /tmp" passed "rm ~/Downloads/delete-folders$$"
check "the files behind a link" refused "rm $dir/link/hosts"
check "every file behind a link" refused "rm -r $dir/link/*"
check "the folder behind a link, by a closing slash" refused "rm -r $dir/link/"
check "a folder outside" refused "rm -r /etc/ssh"
command rm -r $dir ~/Downloads/delete-folders$$
exit $(( failures > 0 ))
