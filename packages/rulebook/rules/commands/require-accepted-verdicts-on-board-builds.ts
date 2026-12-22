import { defineRule } from '@cmodjs/rulebook'
import { boardReader } from '../../lib/board.ts'

type Post = { readonly text?: string; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string } }
type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }
type Read = {
  readonly message?: Post & { 
    readonly id?: string
    readonly labels?: Readonly<Record<string, string>>
    readonly references?: readonly { readonly kind?: string; readonly id?: string }[]
    readonly task?: { readonly state?: string; readonly for?: string | null; readonly blockedBy?: readonly { readonly thread?: string; readonly by?: string }[] } | null
  }
  readonly replies?: readonly Post[]
  readonly labelChanges?: readonly Change[]
}

export default defineRule({
  description: 'Move a thread to build only from a design Jarvis accepted, or after Jordan answered its latest design or approved the thread it was split from, and a release from the approvals of the threads it ships.',
  message: 'A build runs from an accepted design, as the Pipeline says. This thread has no accepted verdict since it last moved to review, no answer from Jordan since, and no parent thread he approved.{{ unapproved }}',
  fix: "Link the design in the thread's first post, label stage=review, and move to build once Jarvis labels verdict=accepted. For a task split from work Jordan approved, name that thread in the first post, and its assignee blocks it on this task. For a release, list every thread it ships under `Ships:` in the first post, and it moves once each of those is approved.",
  files: ['@command'],
  create(context) {
    const { ast } = context.sourceCode
    const unblocked = new Set(
      ('commands' in ast ? ast.commands : [])
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'tasks' && command.args[2] === 'unblock')
        .map((command) => (command.args[3] ?? '').replace(/^#/, '')),
    )
    return {
      Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        if (command.program !== 'cmod' || words[0] !== 'board') return
        const sets = words.some((word) => word === 'stage=build' || word === '--label=stage=build')
        if (!sets) return
        if (words[1] === 'tasks' && words[2] === 'create') {
          context.report({ node: command, data: { unapproved: '' } })
          return
        }
        const thread = words[2]
        if (words[1] !== 'label' || !thread) return
        const read = readOf(thread, named)
        if (read?.message === undefined) return
        const blocked = read.message.task?.state === 'blocked' && !unblocked.has(thread.replace(/^#/, ''))
        if (blocked) {
          context.report({ node: command, data: { unapproved: '' } })
          return
        }
        const mover = boardReader(context.call?.session, named)
        if (buildable(read, mover) || approvedInParent(read, named)) return
        const ships = shipped(read)
        const unapproved = ships.filter((id) => !approvedToShip(readOf(id, named), mover, named))
        if (ships.length > 0 && unapproved.length === 0 && !rejected(read)) return
        const names = unapproved.map((id) => `#${id}`).join(', ')
        context.report({ node: command, data: { unapproved: names && ` It ships threads that are not approved: ${names}.` } })
      },
    }
  },
})

function buildable(read: Read, mover: string | undefined): boolean {
  const verdict = verdictOf(read)
  const handover = handoverOf(read)
  const handedAt = handover?.at ?? ''
  const reviewer = verdict?.by?.actor
  const working = [mover, read.message?.task?.for, handover?.by?.actor]
  const reviewed = verdict?.value === 'accepted' && (verdict.at ?? '') > handedAt && !working.includes(reviewer)
  return reviewed || answered(read)
}

// A parent is a thread its own assignee blocked on this task, so naming an approved thread alone approves nothing.
function approvedInParent(read: Read, named: readonly string[]): boolean {
  if (handoverOf(read) !== undefined) return false
  const parents = new Set((read.message?.references ?? []).filter((reference) => reference.kind === 'thread').map((reference) => (reference.id ?? '').split('-')[0] as string))
  return [...parents].some((id) => {
    const parent = readOf(id, named)
    const task = parent?.message?.task
    const waits = task?.blockedBy?.some((block) => block.thread === read.message?.id && block.by === task.for) ?? false
    return parent !== undefined && waits && parent.message?.labels?.stage === 'build' && answered(parent)
  })
}

// The threads on the first post's "Ships:" line, or in the list under it.
function shipped(read: Read): string[] {
  const lists = [...(read.message?.text ?? '').matchAll(/^Ships:.*(?:\n+[ \t]*[-*] .*)*/gm)].map((match) => match[0]).join('\n')
  return [...new Set([...lists.matchAll(/#(th_[a-z0-9]+)/g)].map((match) => match[1] as string))]
}

// A completed part of an approved thread no longer links to it, so its own move to build is what still shows the approval.
function approvedToShip(read: Read | undefined, mover: string | undefined, named: readonly string[]): boolean {
  if (read === undefined || rejected(read)) return false
  const steps = (read.labelChanges ?? []).filter((change) => change.label === 'stage').map((change) => change.value)
  const built = steps.lastIndexOf('build') > Math.max(steps.lastIndexOf('design'), steps.lastIndexOf('review'))
  return built || buildable(read, mover) || approvedInParent(read, named)
}

function rejected(read: Read): boolean {
  return verdictOf(read)?.value === 'rejected'
}

function verdictOf(read: Read): Change | undefined {
  return (read.labelChanges ?? []).filter((change) => change.label === 'verdict').at(-1)
}

function handoverOf(read: Read): Change | undefined {
  return (read.labelChanges ?? []).filter((change) => change.label === 'stage' && change.value === 'review').at(-1)
}

function answered(read: Read): boolean {
  const handedAt = handoverOf(read)?.at ?? ''
  return [read.message as Post, ...(read.replies ?? [])].some((post) => post.author?.kind === 'person' && post.by?.actor === 'person' && (post.createdAt ?? '') > handedAt)
}

function readOf(thread: string, named: readonly string[]): Read | undefined {
  const run = Bun.spawnSync(['cmod', 'board', ...named, 'read', thread.replace(/^#/, ''), '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}
