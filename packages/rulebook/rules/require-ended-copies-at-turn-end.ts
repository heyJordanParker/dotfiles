import { defineRule } from '@cmodjs/rulebook'

type Listed = { id: string; parent?: string | null; agentType?: string | null; isRunning?: boolean; lastTurn?: { reason?: string } | null }

const COPY = /^(?:jarvis|project-manager)$/

export default defineRule({
  description: 'End a turn only after ending each copy of jarvis or the project manager you started that has answered.',
  message: 'A session you started as a copy of jarvis or the project manager has answered and still runs. The real agent owns that work, so the copy only takes empty turns and bounces mail.',
  fix: 'cmod sessions end <its session id>',
  files: ['@reply'],
  create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session) return {}
    const run = Bun.spawnSync(['cmod', 'sessions', 'list', '--running', '--json'], { stdout: 'pipe', stderr: 'ignore' })
    if (run.exitCode !== 0) return {}
    let listed: Listed[] = []
    try {
      listed = JSON.parse(run.stdout.toString())
    } catch {
      return {}
    }
    const copies = listed.filter(
      (child) => child.parent === session && child.isRunning && COPY.test(child.agentType ?? '') && child.lastTurn?.reason === 'answered',
    )
    if (copies.length > 0) report({ node: sourceCode.ast })
    return {}
  },
})
