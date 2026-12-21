import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardReader } from '../lib/board.ts'

const STARTED_OR_TODO = new Set(['todo', 'design', 'build', 'verify'])

type Listed = {
  id: string
  labels?: Record<string, string>
  task?: { state?: string; claim?: { actor?: string } | null } | null
}

export default defineRule({
  description:
    'End a turn only after claiming your next ready thread when you hold no claim, and never holding a thread at verify with nothing running.',
  message:
    'A thread waits on you with nobody working it: you hold no claim while a ready thread you own waits at todo, design, build, or verify, or you hold a thread at verify with nothing running. An Owner with room pulls its next thread with /triage, a started thread that is not blocked stays claimed, and a verify finishes in the turn that claims it.',
  fix: 'cmod board tasks list --label owner=$CLAUDE_CODE_SESSION_ID lists them. Claim the next one in the command that moves its stage, or move it to backlog. Finish a verify this turn, running every check yourself: on another device through cmod sessions, in a headless browser, or in Jordan\'s own browser through ardia browse. Send it back to build when it fails, or block it on the third party it waits on, such as github. Never block a verify on Jordan to test.',
  files: ['@reply'],
  create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session || typedByPerson(session)) return {}
    const reader = boardReader(session)
    if (reader === undefined) return {}
    const all: Listed[] = boardJson(['tasks', 'list', '--limit', '500', '--json'])?.tasks ?? []
    const held = all.filter((thread) => thread.task?.claim?.actor === reader)
    if (held.some((thread) => thread.labels?.stage === 'verify') && !runsBackgroundWork(session)) {
      report({ node: sourceCode.ast })
      return {}
    }
    if (held.length > 0) return {}
    const waiting = all.filter(
      (thread) =>
        thread.labels?.owner === session &&
        STARTED_OR_TODO.has(thread.labels.stage ?? '') &&
        thread.task?.state === 'ready' &&
        thread.task.claim == null,
    )
    if (waiting.length > 0) report({ node: sourceCode.ast })
    return {}
  },
})

function typedByPerson(session: string): boolean {
  return (json(['cmod', 'sessions', 'read', 'turns', session, '--last', '1', '--json']) as { prompt?: { from?: { type?: string } } }[] | undefined)?.[0]?.prompt?.from?.type === 'person'
}

function runsBackgroundWork(session: string): boolean {
  const running = json(['cmod', 'sessions', 'list', '--running', '--json']) as { id: string; process?: { hasBackgroundWork?: boolean } | null }[] | undefined
  if (running === undefined) return true
  return running.find((listed) => listed.id === session)?.process?.hasBackgroundWork === true
}

function json(command: string[]): unknown {
  const run = Bun.spawnSync(command, { stdout: 'pipe', stderr: 'ignore' })
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}
