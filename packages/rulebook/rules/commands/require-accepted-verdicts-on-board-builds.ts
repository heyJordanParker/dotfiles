import { defineRule } from '@cmodjs/rulebook'
import { boardReader } from '../../lib/board.ts'

type Post = { readonly text?: string; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string } }
type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }
type Read = {
  readonly message?: Post & { readonly task?: { readonly state?: string; readonly for?: string | null } | null }
  readonly replies?: readonly Post[]
  readonly labelChanges?: readonly Change[]
}

export default defineRule({
  description: 'Move a thread to build only from a Plan Jarvis accepted, or after Jordan answered its latest Plan.',
  message: 'A build runs from an accepted Plan, as the Pipeline says. This thread has no accepted verdict since it last moved to review, and no answer from Jordan since.',
  fix: "Link the Plan in the thread's first post, label stage=review, and move to build once Jarvis labels verdict=accepted.",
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
          context.report({ node: command })
          return
        }
        const thread = words[2]
        if (words[1] !== 'label' || !thread) return
        const read = readOf(thread, named)
        if (read?.message === undefined) return
        const blocked = read.message.task?.state === 'blocked' && !unblocked.has(thread.replace(/^#/, ''))
        if (blocked || !buildable(read, boardReader(context.call?.session, named))) context.report({ node: command })
      },
    }
  },
})

function buildable(read: Read, mover: string | undefined): boolean {
  const posts = [read.message as Post, ...(read.replies ?? [])]
  const changes = read.labelChanges ?? []
  const verdict = changes.filter((change) => change.label === 'verdict').at(-1)
  const handover = changes.filter((change) => change.label === 'stage' && change.value === 'review').at(-1)
  const handedAt = handover?.at ?? ''
  const reviewer = verdict?.by?.actor
  const working = [mover, read.message?.task?.for, handover?.by?.actor]
  const reviewed = verdict?.value === 'accepted' && (verdict.at ?? '') > handedAt && !working.includes(reviewer)
  const answered = posts.some((post) => post.author?.kind === 'person' && post.by?.actor === 'person' && (post.createdAt ?? '') > handedAt)
  return reviewed || answered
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
