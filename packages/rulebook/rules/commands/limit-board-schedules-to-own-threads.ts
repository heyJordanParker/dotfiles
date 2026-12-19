import { defineRule } from '@cmodjs/rulebook'

const MESSAGE_ID = /^(?:[0-9a-f]{8}-|th_)/

export default defineRule({
  description: 'Repeat a Board schedule only on a thread you own.',
  message: "A repeating schedule on another session's thread polls what you wait on and wakes its followers with nothing new.",
  fix: 'cmod board inbox follow <thread id>, and end the turn. Its next post wakes you.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, schedule, target] = command.args
        if (command.program !== 'cmod' || board !== 'board' || schedule !== 'schedule' || !target) return
        if (!MESSAGE_ID.test(target) || !command.args.some((word) => /^--(every|cron)(=|$)/.test(word))) return
        const owner = ownerOf(target)
        const session = context.call?.session
        if (session && owner !== undefined && owner !== session) context.report({ node: command })
      },
    }
  },
})

function ownerOf(thread: string): string | undefined {
  const read = Bun.spawnSync(['cmod', 'board', 'read', thread, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (read.exitCode !== 0) return undefined
  try {
    const message = JSON.parse(read.stdout.toString()).message as { thread?: string; id?: string; labels?: Record<string, string> }
    return message.labels?.owner ?? ''
  } catch {
    return undefined
  }
}
