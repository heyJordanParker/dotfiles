import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardReader } from '../lib/board.ts'

const STARTED_OR_TODO = new Set(['todo', 'design', 'build', 'verify'])

type Listed = {
  id: string
  labels?: Record<string, string>
  task?: { state?: string; claim?: { actor?: string } | null } | null
}

export default defineRule({
  description: 'End a turn only after claiming your next ready thread when you hold no claim.',
  message:
    'You hold no claim, and a ready thread you own at todo, design, build, or verify waits on you. An Owner with room pulls its next thread with /triage, and a started thread that is not blocked stays claimed.',
  fix: 'cmod board tasks list --label owner=$CLAUDE_CODE_SESSION_ID lists it. Claim it in the command that moves its stage, block it on who it waits on, or move it to backlog.',
  files: ['@reply'],
  create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session || typedByPerson(session)) return {}
    const owned: Listed[] = boardJson(['tasks', 'list', '--label', `owner=${session}`, '--limit', '500', '--json'])?.tasks ?? []
    const waiting = owned.filter(
      (thread) => STARTED_OR_TODO.has(thread.labels?.stage ?? '') && thread.task?.state === 'ready' && thread.task.claim == null,
    )
    if (waiting.length === 0) return {}
    const reader = boardReader(session)
    if (reader === undefined) return {}
    const all: Listed[] = boardJson(['tasks', 'list', '--limit', '500', '--json'])?.tasks ?? []
    if (all.some((thread) => thread.task?.claim?.actor === reader)) return {}
    report({ node: sourceCode.ast })
    return {}
  },
})

function typedByPerson(session: string): boolean {
  const run = Bun.spawnSync(['cmod', 'sessions', 'read', 'turns', session, '--last', '1', '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (run.exitCode !== 0) return false
  try {
    return JSON.parse(run.stdout.toString())?.[0]?.prompt?.from?.type === 'person'
  } catch {
    return false
  }
}
