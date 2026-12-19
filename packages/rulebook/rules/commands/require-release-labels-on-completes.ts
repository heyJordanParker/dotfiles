import { defineRule } from '@cmodjs/rulebook'
import { readThread } from '../../lib/board.ts'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Complete a thread only when it holds stage=release, or this command labels it so.',
  message: 'A completed thread keeps its old stage, so the Board shows it unreleased. Label it stage=release in this command.',
  fix: 'cmod board label <thread id> stage=release && cmod board tasks complete <thread id> "<what shipped, and its Evidence>"',
  files: ['@command'],
  create(context) {
    const released = new Set<string>()
    for (const command of context.sourceCode.ast.commands) {
      const [board, label, id, ...labels] = words(command.args)
      if (command.program === 'cmod' && board === 'board' && label === 'label' && id && labels.includes('stage=release')) released.add(id)
    }
    return {
      Command(command) {
        const [board, tasks, complete, id] = words(command.args)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || complete !== 'complete' || !id) return
        if (released.has(id)) return
        const at = command.args.indexOf('--board')
        if (readThread(id, at < 0 ? [] : command.args.slice(at, at + 2))?.labels?.stage !== 'release') context.report({ node: command })
      },
    }
  },
})
