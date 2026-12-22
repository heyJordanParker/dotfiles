import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'Block a Board task only with --kind naming who answers.',
  message: 'A block with no --kind drops out of the flow numbers, because nobody is named to answer it.',
  fix: 'cmod board tasks block <thread id> "<what it waits on>" --kind <jordan, the answering channel, or the third party>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, block] = command.args.map((word) => word.replace(/^#/, ''))
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || block !== 'block') return
        if (command.args.some((word) => /^--by(-check)?(=|$)/.test(word))) return
        const at = command.args.indexOf('--kind')
        const kind = at === -1 ? command.args.find((word) => word.startsWith('--kind='))?.slice(7) : command.args[at + 1]
        if (!kind || kind.startsWith('-')) context.report({ node: command })
      },
    }
  },
})
