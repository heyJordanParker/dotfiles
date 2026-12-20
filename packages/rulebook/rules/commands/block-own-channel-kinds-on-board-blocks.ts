import { defineRule } from '@cmodjs/rulebook'
import { projectChannel } from '../../lib/board.ts'
import { absolutePath } from '../../lib/shell.ts'

export default defineRule({
  description: "Block a Board task only on someone outside your own project.",
  message: "A wait on your own project's work is work you hold, so the thread stays at todo until you take it.",
  fix: 'cmod board label <thread id> stage=todo',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, block] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || block !== 'block') return
        const at = command.args.findIndex((word) => word === '--kind' || word.startsWith('--kind='))
        if (at < 0) return
        const flag = command.args[at] ?? ''
        const kind = flag === '--kind' ? command.args[at + 1] : flag.slice('--kind='.length)
        const own = projectChannel(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own !== undefined && kind === own) context.report({ node: command })
      },
    }
  },
})
