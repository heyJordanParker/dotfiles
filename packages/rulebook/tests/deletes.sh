#!/bin/zsh
# Runs the shell's rm on each kind of path and prints whether it frees the space or moves to the Trash. Stand-ins for both programs only print, so nothing is deleted.
zshenv=${0:A:h:h:h}/zsh/.zshenv
folder=$(mktemp -d /tmp/deletes.XXXXXX); cd $folder
mkdir bin 'two words'; touch file; ln -s ~ link
print '#!/bin/sh\necho "frees: $*"' > bin/rm
print '#!/bin/sh\necho "Trash: $*"' > bin/trash
chmod +x bin/rm bin/trash

run() { zsh -f $1 -c "source $zshenv; path=($folder/bin \$path); cd $folder; $2" 2>&1 | grep -E '^(frees|Trash):' | sed "s|$folder|FOLDER|g; s|$HOME|~|g"; }
failures=0
check() {
  local found="$(run "$4" "$2")"
  if [[ $found == "$3" ]]; then echo "ok: $1"; else echo "FAILED: $1"; echo "  expected: $3"; echo "  found:    $found"; (( failures++ )); fi
}

check 'an agent deletes its temporary folder' "rm -rf $folder/file" 'frees: -rf -- FOLDER/file' +i
check 'a path from the folder it runs in' 'rm file' 'frees: -- file' +i
check 'a name with a space' 'rm -r "two words"' 'frees: -r -- two words' +i
check 'the Mac'"'"'s folder for each user' 'rm -f /var/folders/x/y' 'frees: -f -- /var/folders/x/y' +i
check 'a file in /var/tmp' 'rm /var/tmp/build.log' 'frees: -- /var/tmp/build.log' +i
check 'a file in a project' 'rm -rf ~/Developer/shop/file' 'Trash: ~/Developer/shop/file' +i
check 'a temporary file and a project file' 'rm -rf file ~/Developer/shop/file' $'frees: -rf -- file\nTrash: ~/Developer/shop/file' +i
check 'a temporary link to a folder outside it' 'rm link' 'Trash: link' +i
check 'the temporary folder itself' 'rm -rf /tmp' 'Trash: /tmp' +i
check 'a path that leaves the temporary folder' 'rm -rf /tmp/../Users/shop' 'Trash: /tmp/../Users/shop' +i
check 'Jordan deletes a temporary file in his terminal' 'rm -rf file' 'Trash: file' -i

command rm -rf $folder
exit $(( failures > 0 ))
