#!/bin/zsh
# An agent commits a change to the Pipeline only with a post where Jordan said yes, #th_vlmjpvgpwy4y. The posts are real ones: Jordan's yes and the project manager's proposal under it.
source "${0:A:h}/run-folder.zsh"
rule=${0:A:h}/../rules/commands/require-approval-on-pipeline-commits.ts
jordan=th_ez2nrxsdl35u-908epj agent=th_ez2nrxsdl35u-9061pj
cd $(mktemp -d) && git init -q -b main . && mkdir -p rules packages/claude packages/agents/skills/board packages/agents/skills/tdd
sed "s|'../../lib/|'${rule:h:h:h}/lib/|" $rule > rules/pipeline.ts
echo "import { defineConfig } from '@cmodjs/rulebook'
export default defineConfig({ plugins: { tried: './rules' }, rules: { 'tried/pipeline': 'error' } })" > rulebook.config.ts
printf '# Why\nold\n\n# Pipeline\nold\n\n# Who decides\nold\n\n# Principles\nold\n' > packages/claude/CLAUDE.md
echo old > packages/agents/skills/board/SKILL.md; echo old > packages/agents/skills/tdd/SKILL.md
git add . && git -c user.name=t -c user.email=t@t commit -q -m start
c() { # expected, what it shows, command
  local got=passed said=$(rulebook check --command "$3" 2>&1)
  [[ $said == *tried/pipeline* ]] && got=refused
  [[ $got == $1 ]] && echo "ok      $2" || echo "FAILED  $2, got $got: $said"
}
{
  echo new > packages/agents/skills/board/SKILL.md
  c refused "git add and git commit in one command" 'git add packages/agents/skills/board && git commit -m "feat: board changes"'
  c refused "git commit -a" 'git commit -am "feat: board changes"'
  c passed "a staged change to another Skill" 'git add packages/agents/skills/tdd && git commit -m "feat: tdd"'
  git add packages/agents/skills/board/SKILL.md
  c refused "a staged change to /board without the line" 'git commit -m "feat: board changes"'
  c refused "the same, with a post of an agent's" "git commit -m 'feat: board changes' -m 'Approved: @$agent'"
  c passed "the same, with Jordan's post" "git commit -m 'feat: board changes' -m 'Approved: @$jordan'"
  git -c user.name=t -c user.email=t@t commit -q -m 'feat: board changes'
  printf '# Why\nnew\n\n# Pipeline\nold\n\n# Who decides\nold\n\n# Principles\nnew\n' > packages/claude/CLAUDE.md
  c passed "a change to the global CLAUDE.md outside the two sections" 'git commit -am "docs: why"'
  printf '# Why\nold\n\n# Pipeline\nold\n\n# Who decides\nnew\n\n# Principles\nold\n' > packages/claude/CLAUDE.md
  c refused "a change to its Who decides section" 'git commit -am "docs: who"'
  git add packages/claude/CLAUDE.md
  c passed "the same, staged, with Jordan's post" "git commit -m 'docs: who' -m 'Approved: $jordan'"
} > results 2>/dev/null
cat results
! grep -q FAILED results && [[ $(wc -l < results) -eq 9 ]]
