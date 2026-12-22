#!/bin/zsh
# The Pipeline's Module files and design keep their sections: Module.md, Capabilities.md, UX.md, the CLAUDE.md imports, and docs/designs.
d=$(mktemp -d) && mkdir -p $d/{good,bad}/docs/designs/{p,no-module,finished} && cd $d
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
printf "# P\n\n## Problem\nx\n## sessions\n$M## board\n$M$E## Revisions\n1. x\n" > good/docs/designs/p/design.md
printf "# P\n\n## Problem\nx\n## sessions\n$M## board\n### Capabilities\nnone\n### API changes\nnone\n### Depends on\nnone\n$E" > bad/docs/designs/p/design.md
printf "# P\n\n## Problem\nx\n$E" > bad/docs/designs/no-module/design.md
printf '# P\n\n## Problem\nx\n## Modules\nnone\n## Capability changes\nnone\n## UX changes\nnone\n## Precedent\nx\n## Architecture\nx\n## Verification\nx\n## Done when\nx\n' > good/docs/designs/finished/design.md
for k in good bad; do
  echo "$k Module.md: $(r require-module-sections $k/Module.md)"
  echo "$k Capabilities.md: $(r require-capability-lines $k/Capabilities.md)"
  echo "$k UX.md: $(r require-ux-sections $k/UX.md)"
  echo "$k CLAUDE.md imports: $(r require-module-file-imports $k/CLAUDE.md)"
  echo "$k design: $(r require-design-sections $k/docs/designs/p/design.md)"
done
echo "a design with no Module section: $(r require-design-sections bad/docs/designs/no-module/design.md)"
echo "a design accepted in the old shape: $(r require-design-sections good/docs/designs/finished/design.md)"
rm -r $d
