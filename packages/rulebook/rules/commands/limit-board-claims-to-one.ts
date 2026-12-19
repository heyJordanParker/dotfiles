import { defineRule } from '@cmodjs/rulebook'

type Claimed = { id: string; task?: { claim?: { actor?: string } } }

export default defineRule({
  description: 'Hold one Board claim at a time.',
  message: 'You hold another claim. Release it, block it, or complete it before you claim the next thread, as /board says.',
  fix: 'cmod board tasks release <the other thread id>, then cmod board tasks claim <thread id> --lease 1h',
  files: ['@command'],
  create(context) {
    const session = context.call?.session
    return {
      Command(command) {
        const [board, tasks, claim, thread] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || claim !== 'claim' || !thread || thread.startsWith('--') || !session) return
        const env = { ...process.env, CLAUDE_CODE_SESSION_ID: session }
        const reader = json(['cmod', 'board', 'inbox', '--limit', '1', '--json'], env)?.items?.[0]?.reader as string | undefined
        if (!reader?.includes('+')) return
        const claimed = (json(['cmod', 'board', 'tasks', '--state', 'claimed', '--json'], env)?.tasks ?? []) as Claimed[]
        if (claimed.some((task) => task.id !== thread && task.task?.claim?.actor === reader)) context.report({ node: command })
      },
    }
  },
})

function json(argv: string[], env: Record<string, string | undefined>): any {
  const run = Bun.spawnSync(argv, { stdout: 'pipe', stderr: 'ignore', env })
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}
