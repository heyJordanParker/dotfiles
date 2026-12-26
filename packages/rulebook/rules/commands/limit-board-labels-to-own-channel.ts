import { defineRule } from '@cmodjs/rulebook'
import { isAssignee, isOwnDirect, projectChannel, readThread, SHARED_CHANNELS } from '../../lib/board.ts'
import { absolutePath } from '../../lib/shell.ts'

export default defineRule({
  description: "Label only threads in your own project's channel, your own direct message, or how-we-work, except a reviewer's verdict, the project manager's flow, and the task you are assigned.",
  message: "Another project's thread belongs to its Orchestrator, who sets its stage, due, and every other label.",
  fix: 'cmod board reply <the id of the post it is about> "@<its owner handle> <what should change, and why>"',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const words = command.args
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread || context.call?.agentType === 'project-manager') return
        const set = words.slice(3).filter((word) => !word.startsWith('--') && word.includes('='))
        if (set.length > 0 && set.every((word) => word.startsWith('verdict='))) return
        const own = projectChannel(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own === undefined) return
        const read = await readThread(thread)
        const channel = read?.channel
        if (read === undefined || channel === undefined || channel === own || SHARED_CHANNELS.has(channel)) return
        if ((await isOwnDirect(channel, context.call?.session)) || (await isAssignee(thread, channel, context.call?.session))) return
        context.report({ node: command })
      },
    }
  },
})
