import { defineRule } from '@cmodjs/rulebook'
import { boardReader, ownerOf, readOf } from '../../lib/board.ts'

const MESSAGE_ID = /^(?:[0-9a-f]{8}-|th_)/

export default defineRule({
  description: 'Repeat a Board schedule only on a thread you own, or under a post where Jordan tags you.',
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
        const read = session ? await readOf(target) : undefined
        const thread = read?.message
        const reader = session && thread ? await boardReader(session) : undefined
        if (thread === undefined || reader === undefined || ownerOf(thread) === reader) return
        // Jordan orders a chase by tagging the agent in his post, so a schedule under that post is his order.
        const post = read?.replies?.find((reply) => reply.id === target.replace(/^#/, ''))
        const ordered = post?.author?.kind === 'person' && post.references?.some((ref) => ref.kind === 'agent' && reader === `person+${ref.id}`)
        if (!ordered) context.report({ node: command })
      },
    }
  },
})
