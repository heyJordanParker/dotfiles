import { defineRule } from '@cmodjs/rulebook'
import { hasMention, readThread } from '../../lib/board.ts'

export default defineRule({
  description: 'Reply in a thread another session owns only with an @mention.',
  message: "A post reaches a stopped session only through an @mention, so the thread's Owner may never read this one, as /board says.",
  fix: 'cmod board reply <thread id> "@<the handle of the session that acts next> <text>"',
  files: ['@command'],
  create(context) {
    const session = context.call?.session
    return {
      Command(command) {
        const [board, reply, thread, text] = command.args
        if (command.program !== 'cmod' || board !== 'board' || reply !== 'reply' || !thread || text === undefined || !session) return
        if (text.startsWith('--') || text.includes('$') || hasMention(text)) return
        const owner = readThread(thread)?.labels?.owner
        if (owner && owner !== session) context.report({ node: command })
      },
    }
  },
})
