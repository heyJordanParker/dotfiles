import { defineRule } from '@cmodjs/rulebook'
import { absolutePath } from '../../lib/shell.ts'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Complete a thread only after its commits are on the development branch.',
  message: "This checkout's HEAD is not on origin's development branch yet, so the work has not landed.",
  fix: 'git pull --rebase && git push, then complete the thread',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, complete] = words(command.args)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || complete !== 'complete') return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        if (!landed(folder)) context.report({ node: command })
      },
    }
  },
})

function landed(folder: string): boolean {
  const git = (...args: string[]) => Bun.spawnSync(['git', '-C', folder, ...args], { stdout: 'ignore', stderr: 'ignore' }).exitCode
  if (git('rev-parse', '--verify', '--quiet', 'refs/remotes/origin/HEAD') !== 0) return true
  return git('merge-base', '--is-ancestor', 'HEAD', 'refs/remotes/origin/HEAD') === 0
}
