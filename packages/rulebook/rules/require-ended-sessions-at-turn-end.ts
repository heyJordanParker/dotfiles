import { defineRule } from '@cmodjs/rulebook'

type Listed = { id: string; parent?: string | null; isRunning?: boolean; lastTurn?: { reason?: string } | null }

export default defineRule({
  description: 'End a turn only after ending each session you started that has answered.',
  message: 'A session you started has answered and still runs. Its report reached you, so it only takes empty turns and bounces mail.',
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
    const answered = listed.filter((child) => child.parent === session && child.isRunning && child.lastTurn?.reason === 'answered')
    if (answered.length > 0) report({ node: sourceCode.ast })
    return {}
  },
})
