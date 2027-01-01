import { defineRule } from '@cmodjs/rulebook'
import { git } from '../../lib/git.ts'
import { commitsIn, threadsOf } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Complete a thread only after its commits are on the development branch.',
  message: 'A commit of this thread is in this checkout and not on the development branch yet: {{ commits }}.',
  fix: "Bring the thread's branch to the development branch once /check-proof accepted it, as /build says, then complete the thread.",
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

// A thread's commits are those on its own branch and those that name it with `Part of`. Agents share a folder, so a commit that names no thread on another branch is somebody else's. `--cherry-pick` leaves out a commit that was pushed as a copy, and a commit whose subject the development branch holds was pushed reworked, as a rebase leaves the old copy on a stale branch.
function unpushedOf(thread: string, folder: string): readonly string[] {
  if (git(folder, 'rev-parse', '--verify', '--quiet', 'refs/remotes/origin/HEAD') === undefined) return []
  const id = isThread(thread) ? thread : git(folder, 'branch', '--show-current')?.trim() ?? ''
  if (!isThread(id)) return []
  const named = commitsIn(folder, 'refs/remotes/origin/HEAD...HEAD', '--cherry-pick', '--right-only').filter(({ body }) => threadsOf(body).includes(id))
  const hasBranch = git(folder, 'rev-parse', '--verify', '--quiet', `refs/heads/${id}`) !== undefined
  const branch = hasBranch ? commitsIn(folder, `refs/remotes/origin/HEAD...refs/heads/${id}`, '--cherry-pick', '--right-only') : []
  const landed = new Set(hasBranch ? commitsIn(folder, `refs/heads/${id}..refs/remotes/origin/HEAD`).map(({ subject }) => subject) : [])
  const subjects = new Map([...named, ...branch].filter(({ subject }) => !landed.has(subject)).map(({ id: commit, subject }) => [commit, `"${subject}"`]))
  return [...subjects.values()]
}

const isThread = (word: string) => /^th_[a-z0-9]+$/.test(word)
