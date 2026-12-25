import { defineRule } from '@cmodjs/rulebook'
import { deletesOutsideAllowedFolders, skipsTheTrash } from '../../lib/delete.ts'

export default defineRule({
  description: 'Delete only with an rm your shell runs, inside the dotfiles, $PROJECTS_FOLDER, $REFERENCES_FOLDER, ~/Downloads, ~/Desktop, ~/conductor, ~/.claude, ~/.local/state/rulebook/sessions, or a temporary folder, which is /tmp, /var/tmp, or /var/folders/<user>/T on a Mac, and on another computer only named paths in a temporary folder.',
  message: 'Run rm yourself on paths you name, or delete it by hand. On another computer, name each path in full, as in ssh <computer> rm -r /tmp/<folder>.',
  files: ['@command'],
  create(context) {
    if (skipsTheTrash(context) || deletesOutsideAllowedFolders(context)) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
