import { defineRule } from '@cmodjs/rulebook'
import { readThread } from '../../lib/board.ts'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Complete a task only when it holds stage=verify, or this command labels it so. A plain post needs no stage.',
  message: 'A completed task keeps its old stage, so the Board shows it finished without its spot check. Label it stage=verify in this command.',
  fix: 'cmod board label <thread id> stage=verify && cmod board tasks complete <thread id> "<what changed, and its Evidence>"',
  files: ['@command'],
  create(context) {
    const verified = new Set<string>()
    for (const command of context.sourceCode.ast.commands) {
      const [board, label, id, ...labels] = words(command.args)
      if (command.program === 'cmod' && board === 'board' && label === 'label' && id && labels.includes('stage=verify')) verified.add(id)
    }
    return {
      async Command(command) {
        const [board, tasks, complete, id] = words(command.args)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || complete !== 'complete' || !id || command.args.includes('--help')) return
        if (verified.has(id)) return
        const at = command.args.indexOf('--board')
        const thread = await readThread(id, at < 0 ? [] : command.args.slice(at, at + 2))
        const isPost = thread !== undefined && !thread.task
        if (!isPost && thread?.labels?.stage !== 'verify') context.report({ node: command })
      },
    }
  },
})
