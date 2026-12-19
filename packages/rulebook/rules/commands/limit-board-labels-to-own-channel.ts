import { defineRule } from '@cmodjs/rulebook'
import { projectChannel, SHARED_CHANNELS, threadChannel } from '../../lib/board.ts'
import { absolutePath } from '../../lib/shell.ts'

export default defineRule({
  description: "Label only threads in your own project's channel or how-we-work, except a reviewer's verdict and the project manager's flow.",
  message: "Another project's thread belongs to its Orchestrator, who sets its stage, owner, due, and every other label.",
  fix: 'cmod board reply <thread id> "@<its owner handle> <what should change, and why>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread || context.call?.agentType === 'project-manager') return
        const set = words.slice(3).filter((word) => !word.startsWith('--') && word.includes('='))
        if (set.length > 0 && set.every((word) => word.startsWith('verdict='))) return
        const own = projectChannel(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own === undefined) return
        const channel = threadChannel(thread, named)
        if (channel !== undefined && channel !== own && !SHARED_CHANNELS.has(channel)) context.report({ node: command })
      },
    }
  },
})
