import { defineRule } from '@cmodjs/rulebook'
import { askCmod, runningSessions } from '../lib/cmod.ts'
import { programsLeftRunning } from '../lib/programs.ts'

type Session = {
  id: string
  project?: string
  repository?: string
  isRunning?: boolean
  end?: { reason?: string }
  process?: { jobs?: { type?: string; status?: string }[] } | null
}

export default defineRule({
  description: 'End a turn only after stopping each program you started that runs on without a parent.',
  message: 'These programs, started by you or by an ended session of this project, run on without a parent: {{ programs }}.',
  fix: '{{ stops }}. Start one you still need again with run_in_background, so it stays yours.',
  files: ['@reply'],
  async create({ call, sourceCode, report }) {
    const session = call?.session
    if (!session) return {}
    const left = await programsLeftRunning()
    if (left.length === 0) return {}
    const running = (await runningSessions<Session>(call)) ?? []
    const mine = running.find(({ id }) => id === session) ?? (await sessionNamed(session))
    const others = [...new Set(left.map((program) => program.session))].filter((other) => other !== session && !running.some(({ id }) => id === other))
    const owners = await Promise.all(others.map(sessionNamed))
    const subagentWorks = mine?.process?.jobs?.some(({ type, status }) => type === 'subagent' && status === 'running') === true
    const named = new Set(subagentWorks ? [] : [session])
    others.forEach((other, place) => {
      if (isEndedHere(owners[place], mine)) named.add(other)
    })
    const found = left.filter((program) => named.has(program.session))
    if (found.length === 0) return {}
    report({
      node: sourceCode.ast,
      data: {
        programs: found.map(({ pid, command }) => `${pid} ${command.replace(/^\S*\//, '').slice(0, 80)}`).join(', '),
        stops: `kill ${found.flatMap(({ family }) => family).join(' ')}`,
      },
    })
    return {}
  },
})

function sessionNamed(id: string): Promise<Session | undefined> {
  return askCmod<Session>('Sessions.session', id)
}

function isEndedHere(other: Session | undefined, mine: Session | undefined): boolean {
  if (other === undefined || mine === undefined || other.isRunning !== false || other.end?.reason !== 'end') return false
  return (other.repository ?? other.project) === (mine.repository ?? mine.project)
}
