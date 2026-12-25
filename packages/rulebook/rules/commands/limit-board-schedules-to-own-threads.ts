import { defineRule } from '@cmodjs/rulebook'
import { boardReader, ownerOf, readThread } from '../../lib/board.ts'

const MESSAGE_ID = /^(?:[0-9a-f]{8}-|th_)/

export default defineRule({
  description: 'Repeat a Board schedule only on a thread you own.',
  message: "A repeating schedule on another session's thread polls what you wait on and wakes its followers with nothing new.",
  fix: 'cmod board inbox follow <thread id>, and end the turn. Its next post wakes you.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const [board, schedule, target] = command.args
        if (command.program !== 'cmod' || board !== 'board' || schedule !== 'schedule' || !target) return
        if (!MESSAGE_ID.test(target) || !command.args.some((word) => /^--(every|cron)(=|$)/.test(word))) return
        const session = context.call?.session
        const thread = session ? await readThread(target) : undefined
        const reader = session && thread ? await boardReader(session) : undefined
        if (thread !== undefined && reader !== undefined && ownerOf(thread) !== reader) context.report({ node: command })
      },
    }
  },
})
