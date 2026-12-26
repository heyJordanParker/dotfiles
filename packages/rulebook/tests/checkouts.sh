#!/bin/zsh
# A branch switch passes, and a checkout that overwrites files is refused, #th_krohhl2uygce.
source "${0:A:h}/run-folder.zsh"
d=$(mktemp -d "${TMPDIR:-/tmp}/checkouts.XXXX")
cd $d
git init -q .
mkdir src
echo a > src/app.ts
echo b > gone.ts
git add .
rm gone.ts
c() {
  local got=passed out
  out=$(rulebook check --command "$3" 2>&1)
  grep -q block-checkout-of-files <<<"$out" && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || echo "FAILED  $2, got $got: $out"
}
{
  c passed "a branch of a remote" 'git checkout -q upstream/main' &
  c passed "a branch with a slash" 'git checkout feature/cart' &
  c passed "a tag with dots" 'git checkout v1.2.0' &
  c passed "a remote branch in a clone the command makes" 'T=/tmp/none; cat > notes <<END
hi
END
git clone -q origin $T/app; cd $T/app; git fetch -q origin; git checkout -q upstream/main' &
  c refused "a file" 'git checkout src/app.ts' &
  c refused "a file that was deleted" 'git checkout gone.ts' &
  c refused "a folder" 'git checkout src' &
  c refused "every file" 'git checkout .' &
  c refused "a pattern" "git checkout '*.ts'" &
  c refused "a file of another branch" 'git checkout main src/app.ts' &
  c refused "a file after two dashes" 'git checkout -- src/app.ts' &
  c refused "a file in a folder nobody can name yet" 'cd $APP; git checkout src/app.ts' &
  c refused "a file named by a variable" 'git checkout $F/app.ts' &
  wait
} > results 2>/dev/null
cat results
grep -q FAILED results && failed=1 || failed=0
[[ $(wc -l < results) -ge 13 ]] || failed=1
rm -r $d
exit $failed
