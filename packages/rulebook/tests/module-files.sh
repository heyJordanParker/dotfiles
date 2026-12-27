#!/bin/zsh
# The Pipeline's Module files and design keep their sections: Module.md, Capabilities.md, UX.md, the CLAUDE.md imports, and docs/designs.
source "${0:A:h}/run-folder.zsh"
d=$(mktemp -d) && mkdir -p $d/{good,bad} && cd $d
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
cat > write-designs.py <<'P'
import re
from pathlib import Path
top = ['Request', 'Related requests', 'Problem', 'Why', 'Goal', 'Current state', 'Root cause', 'Solution', 'Ways', "User's perspective", 'UX', 'Architecture']
end = ['Related work', 'Overlaps', 'Verification', 'Done when', 'Revisions']
module = '## sessions\n### Capabilities\n- A mod author can keep a secret out of its files.\n+ - A mod author can start a session.\n### Precedent\ntmux\n### API\n- `start`: a running session\n### Depends on\nnone\n'
section = lambda name: f'## {name}\nx\n'
cause = '## Root cause\n1. A session waits.\n\n**Root cause:** cmod decided to start one session at a time.\n'
whole = '# P\n\n' + ''.join(map(section, top)).replace(section('Root cause'), cause) + module + ''.join(map(section, end))
old = '# P\n\n## Problem\nx\n' + module.replace('### API\n', '### API changes\n') + ''.join(map(section, ['Overlaps', 'UX changes', 'Architecture', 'Verification', 'Done when']))
older = '# P\n\n' + ''.join(map(section, ['Problem', 'Modules', 'Capability changes', 'UX changes', 'Precedent', 'Architecture', 'Verification', 'Done when']))
def write(name, text):
    Path(f'docs/designs/{name}').mkdir(parents=True, exist_ok=True)
    Path(f'docs/designs/{name}/design.md').write_text(text)
write('whole', whole)
write('no-cause', whole.replace(cause, ''))
write('cause-in-a-sentence', whole.replace(cause, '').replace('## Problem\nx\n', '## Problem\nx\n### Why it happens\nThe root cause is that cmod starts one session at a time.\n'))
under_the_problem = whole.replace(cause, '').replace('## Problem\nx\n', '## Problem\nx\n#' + cause)
write('cause-under-the-problem', under_the_problem)
write('held-with-the-cause-under-the-problem', under_the_problem)
write('cause-after-the-solution', whole.replace(cause, '').replace(section('Solution'), section('Solution') + cause))
write('held-with-no-cause', whole.replace(cause, ''))
write('no-module', whole.replace(module, ''))
write('no-why', whole.replace(section('Why'), ''))
write('no-ways', whole.replace(section('Ways'), ''))
write('held-with-no-ways', whole.replace(section('Ways'), ''))
write('ways-after-the-ux', whole.replace(section('Ways'), '').replace(section('UX'), section('UX') + section('Ways')))
write('no-precedent', whole.replace('### Precedent\ntmux\n', ''))
write('other-order', whole.replace(section('Why'), '').replace(section('Goal'), section('Goal') + section('Why')))
write('thread-id', whole.replace('## Goal\nx', '## Goal\nx, as th_abcdefgh1234 says'))
write('agent-id', whole.replace('## Goal\nx', '## Goal\n> ask @[person+ag_abcdefgh1234]'))
write('reply-id', whole.replace('## Goal\nx', '## Goal\nx, as 6649fe37-53mr says'))
write('no-capability', whole.replace('- A mod author can keep a secret out of its files.\n', ''))
write('no-call', whole.replace('- `start`: a running session', 'none'))
write('long-lists', whole.replace('+ - A mod author can start a session.\n', '+ - A mod author can start one more session.\n' * 300))
write('long-text', whole.replace('## Problem\nx', '## Problem\n' + 'A session waits for its turn.\n' * 400))
write('unnamed-module', whole.replace('## sessions', '## Herdr'))
write('new-module', whole.replace('## sessions', '## Sleep').replace('- A mod author can keep a secret out of its files.\n', ''))
write('fenced-heading', whole.replace('## Goal\nx', '## Goal\n```markdown\n## Not a section\n```'))
write('new-in-the-old-shape', old)
write('accepted-before', old)
planned = whole.replace(section('Verification'), section('Plan') + section('Verification'))
write('build-steps', planned)
write('accepted-with-build-steps', planned)
write('accepted-in-the-first-shape', older)
P
git init -q . && mkdir sessions && cp good/{Module,Capabilities}.md sessions && python3 write-designs.py
git add docs/designs/{accepted*,held*} && GIT_AUTHOR_DATE=2026-12-20T00:00:00Z GIT_COMMITTER_DATE=2026-12-20T00:00:00Z git commit -q --no-verify -m "docs: designs of last week" && git rm -q --cached -r docs && GIT_COMMITTER_DATE=2026-12-21T00:00:00Z git commit -q --no-verify --allow-empty -m "docs: only an older commit holds them"
cat > checks <<'C'
Module.md require-module-sections
Capabilities.md require-capability-lines
UX.md require-ux-sections
CLAUDE.md require-module-file-imports
C
for k in good bad; do while read file rule; do echo "$k $file: $(r $rule $k/$file)" > $k/$file.result & done < checks; done; wait; cat {good,bad}/*.result
for design in docs/designs/*; do echo "design $(basename $design): $(r require-design-sections $design/design.md)" > $design/result & done; wait; cat docs/designs/*/result
for k in long-lists long-text; do echo "the length of $k: $(r block-long-prompts docs/designs/$k/design.md)"; done
git add -f docs/designs/no-capability && echo "a revision git already holds, once the Module has gained a line: $(r require-design-sections docs/designs/no-capability/design.md)"
# A partial clone lacks some files, so git asks the server for each one it does not hold, over minutes in a large repository.
git config uploadpack.allowFilter true && git add sessions && git commit -q --no-verify -m "docs: designs a clone gets"
git clone -q --filter=blob:none "file://$d" clone && cd clone && mkdir -p docs/designs/changed
printf '#!/bin/sh\necho asked >> %s\nexec git-upload-pack "$@"\n' $d/asked > $d/upload-pack && chmod +x $d/upload-pack && git config remote.origin.uploadpack $d/upload-pack
cp ../docs/designs/whole/design.md docs/designs/changed/ && echo changed >> docs/designs/changed/design.md
echo "a changed design in a partial clone: $(r require-design-sections docs/designs/changed/design.md), and git asks the server $(cat $d/asked 2>/dev/null | wc -l | tr -d ' ') times"
rm -rf $d
