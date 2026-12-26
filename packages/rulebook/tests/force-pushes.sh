#!/bin/zsh
# Every way to force push is refused, and every other push passes, #th_orpjtoj6bqbh. A check outside a session holds no role, so the rule is tried here without its roles line.
source "${0:A:h}/run-folder.zsh"
rule=${0:A:h}/../rules/commands/block-force-pushes-by-builders.ts
cd $TMPDIR && git init -q . && mkdir rules
grep -q "roles: \['builder'\]" $rule && grep -v 'roles:' $rule > rules/forced.ts
echo "import { defineConfig } from '@cmodjs/rulebook'
export default defineConfig({ plugins: { tried: './rules' }, rules: { 'tried/forced': 'error' } })" > rulebook.config.ts
c() { # expected, command
  local got=passed said=$(rulebook check --command "$2" 2>&1)
  [[ $said == *tried/forced* ]] && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || echo "FAILED  $2, got $got: $said"
}
{
  for push in 'git push --force origin main' 'git push -f' 'git push -qf origin main' 'git -C app push --force-with-lease origin land/cart' 'git push --force-with-lease=main:abc123 origin HEAD:main' 'git push origin +HEAD:main' 'git push --mirror origin' 'git pull --rebase && git push origin main --force'; do c refused $push &; done
  for push in 'git push origin HEAD:main' 'git push -q -u origin land/cart' 'git push --follow-tags origin main' 'git push origin --delete land/cart' 'git fetch --force origin' 'git commit -m push --allow-empty'; do c passed $push &; done
  wait
} > results 2>/dev/null
cat results
! grep -q FAILED results && [[ $(wc -l < results) -eq 14 ]]
