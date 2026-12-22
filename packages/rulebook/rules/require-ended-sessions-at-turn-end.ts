import { defineRule } from '@cmodjs/rulebook'
import { askCmod } from '../lib/cmod.ts'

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
    const listed = (await askCmod<Listed[]>('Sessions.sessions', { running: true })) ?? []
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
