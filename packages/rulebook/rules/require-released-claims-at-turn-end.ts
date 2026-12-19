import { defineRule } from '@cmodjs/rulebook'

type Claimed = { id: string; task?: { claim?: { actor?: string } } }

export default defineRule({
  description: 'End a turn only with every Board claim released, blocked, or completed.',
  message: 'You still hold a Board claim. A claimed thread shows someone working it, so finish it, block it on what it waits on, or release it before the turn ends.',
  fix: 'cmod board tasks block <thread id> "<what it waits on>" --kind <who answers>, or cmod board tasks release <thread id>',
  files: ['@reply'],
  create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session) return {}
    const env = { ...process.env, CLAUDE_CODE_SESSION_ID: session }
    const reader = json(['cmod', 'board', 'inbox', '--limit', '1', '--json'], env)?.items?.[0]?.reader as string | undefined
    if (!reader?.includes('+')) return {}
    const claimed = (json(['cmod', 'board', 'tasks', '--state', 'claimed', '--json'], env)?.tasks ?? []) as Claimed[]
    if (claimed.some((task) => task.task?.claim?.actor === reader)) report({ node: sourceCode.ast })
    return {}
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
