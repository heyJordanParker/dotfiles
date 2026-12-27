import { defineRule } from '@cmodjs/rulebook'
import { deletesOutsideTemporaryFoldersElsewhere, skipsTheTrash } from '../../lib/delete.ts'

export default defineRule({
  description: 'Delete only with an rm your shell runs, which refuses a path outside the folders agents may clean, and on another computer only named paths in a temporary folder, which is /tmp, /var/tmp, or /var/folders/<user>/T on a Mac.',
  message: 'Run rm yourself, as in rm -r $folder, without a program or another shell in front of it. On another computer, name each path in full, as in ssh <computer> rm -r /tmp/<folder>.',
  files: ['@command'],
  create(context) {
    if (skipsTheTrash(context) || deletesOutsideTemporaryFoldersElsewhere(context)) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
