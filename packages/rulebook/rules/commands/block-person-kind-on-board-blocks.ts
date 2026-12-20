import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'Block a task on Jordan with --kind jordan, never --kind person.',
  message: 'A block of kind person reaches no Inbox, so Jordan never sees the question.',
  fix: 'cmod board tasks block <thread id> "Your question is in #<post id>" --kind jordan',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, block] = command.args.map((word) => word.replace(/^#/, ''))
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || block !== 'block') return
        const at = command.args.indexOf('--kind')
        const kind = at === -1 ? command.args.find((word) => word.startsWith('--kind='))?.slice(7) : command.args[at + 1]
        if (kind === 'person') context.report({ node: command })
      },
    }
  },
})
