import { defineRule } from '@cmodjs/rulebook'
import { git } from '../../lib/git.ts'
import { commitsIn, threadsOf } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Complete a thread only after its commits are on the development branch.',
  message: 'A commit of this thread is in this checkout and not on the development branch yet: {{ commits }}.',
  fix: "git pull --rebase && git push, then complete the thread. When another thread's commits wait in this folder, push only this thread's, with git cherry-pick in a worktree of its own.",
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, complete, thread = ''] = words(command.args)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || complete !== 'complete') return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const commits = unpushedOf(thread, folder)
        if (commits.length > 0) context.report({ node: command, data: { commits: commits.join(', ') } })
      },
    }
  },
})

// Agents share a folder, so another thread's commit in it holds nothing up. `--cherry-pick` leaves out a commit that was pushed as a copy.
function unpushedOf(thread: string, folder: string): readonly string[] {
  if (git(folder, 'rev-parse', '--verify', '--quiet', 'refs/remotes/origin/HEAD') === undefined) return []
  const commits = commitsIn(folder, 'refs/remotes/origin/HEAD...HEAD', '--cherry-pick', '--right-only')
  const isNamed = /^th_[a-z0-9]+$/.test(thread) && commits.some(({ body }) => threadsOf(body).length > 0)
  return commits.filter(({ body }) => !isNamed || threadsOf(body).includes(thread)).map(({ subject }) => `"${subject}"`)
}
