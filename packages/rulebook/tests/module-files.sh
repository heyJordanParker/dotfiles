#!/bin/zsh
# The Pipeline's Module files and Plan keep their sections: Module.md, Capabilities.md, UX.md, the CLAUDE.md imports, and docs/plans.
d=$(mktemp -d) && mkdir -p $d/good/docs/plans $d/bad/docs/plans && cd $d
r() { rulebook check $2 2>&1 | grep -q "global/$1" && echo refused || echo passed; }
printf '# sessions\n\nsessions runs agent sessions.\n\n## Public API\n\n- `start`: a running session\n\n## Depends on\n\n- none\n' > good/Module.md
printf 'sessions runs agent sessions.\n\n## Depends on\n\n- none\n' > bad/Module.md
printf '# Capabilities\n\n- A mod author can keep a secret out of its files.\n' > good/Capabilities.md
printf '# Capabilities\n\n- Wraps the Stripe SDK.\n' > bad/Capabilities.md
printf '# Sidebar\n\n## Right-click a session\nSees: a menu with Open and Delete\nGoes to: stays\n' > good/UX.md
printf '# Sidebar\n\n## Right-click a session\nA menu opens.\n' > bad/UX.md
printf '# Precedent\n\nsessions copies tmux.\n' | tee good/Precedent.md > bad/Precedent.md
printf '# WHY\n\nRuns sessions.\n\n@Module.md\n@Capabilities.md\n@UX.md\n@Precedent.md\n' > good/CLAUDE.md
printf '# WHY\n\nRuns sessions.\n\n@Module.md\n' > bad/CLAUDE.md
M='### Capabilities\n- A mod author can start a session.\n### Precedent\ntmux\n### API changes\nnone\n### Depends on\nnone\n'
E='## Overlaps\nnone\n## UX changes\nnone\n## Architecture\nx\n## Verification\nx\n## Done when\nx\n'
printf "# P\n\n## Problem\nx\n## sessions\n$M## board\n$M$E## Revisions\n1. x\n" > good/docs/plans/p.md
printf "# P\n\n## Problem\nx\n## sessions\n$M## board\n### Capabilities\nnone\n### API changes\nnone\n### Depends on\nnone\n$E" > bad/docs/plans/p.md
printf "# P\n\n## Problem\nx\n$E" > bad/docs/plans/no-module.md
printf '# P\n\n## Problem\nx\n## Modules\nnone\n## Capability changes\nnone\n## UX changes\nnone\n## Precedent\nx\n## Architecture\nx\n## Verification\nx\n## Done when\nx\n' > good/docs/plans/finished.md
for k in good bad; do
  echo "$k Module.md: $(r require-module-sections $k/Module.md)"
  echo "$k Capabilities.md: $(r require-capability-lines $k/Capabilities.md)"
  echo "$k UX.md: $(r require-ux-sections $k/UX.md)"
  echo "$k CLAUDE.md imports: $(r require-module-file-imports $k/CLAUDE.md)"
  echo "$k Plan: $(r require-plan-sections $k/docs/plans/p.md)"
done
echo "a Plan with no Module section: $(r require-plan-sections bad/docs/plans/no-module.md)"
echo "a Plan accepted in the old shape: $(r require-plan-sections good/docs/plans/finished.md)"
rm -r $d
