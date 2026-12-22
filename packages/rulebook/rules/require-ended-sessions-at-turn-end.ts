import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { defineRule } from '@cmodjs/rulebook'

type Listed = {
  id: string
  title?: string
  parent?: string | null
  isRunning?: boolean
  lastTurn?: { reason?: string } | null
  process?: { status?: string; hasBackgroundWork?: boolean } | null
  metadata?: { lane?: unknown } | null
  task?: unknown
}

export default defineRule({
  description:
    'End a turn only after ending each session you started that has answered, runs no background work, holds no lane, and holds no Board task.',
  message:
    'These sessions you started have answered, still run, and hold no Board task: {{ sessions }}. Their reports reached you, so they only take empty turns and bounce mail.',
  fix: '{{ ends }}',
  files: ['@reply'],
  async create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session) return {}
    const listed = await runningSessions()
    const finished = listed.filter(
      (child) =>
        child.parent === session &&
        child.isRunning &&
        child.lastTurn?.reason === 'answered' &&
        child.process?.status === 'ready' &&
        child.process.hasBackgroundWork !== true &&
        child.metadata?.lane === undefined &&
        child.task == null,
    )
    if (finished.length === 0) return {}
    report({
      node: sourceCode.ast,
      data: {
        sessions: finished.map(({ id, title }) => `${id} "${title ?? ''}"`).join(', '),
        ends: finished.map(({ id }) => `cmod sessions end ${id}`).join(' && '),
      },
    })
    return {}
  },
})

async function runningSessions(): Promise<Listed[]> {
  try {
    const { url, token } = JSON.parse(readFileSync(join(homedir(), '.local/share/cmod/serve.json'), 'utf8'))
    const answer = await fetch(new URL('/rpc', url.replace(/^ws/, 'http')), {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'cmod/Sessions.sessions', params: [{ running: true }] }),
    })
    return ((await answer.json()) as { result?: Listed[] }).result ?? []
  } catch {
    return []
  }
}
