// Reads whether a Board thread may be built, and whether it may ship.

type Post = { readonly text?: string; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string } }
type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }
export type Read = {
  readonly message?: Post & {
    readonly id?: string
    readonly labels?: Readonly<Record<string, string>>
    readonly references?: readonly { readonly kind?: string; readonly id?: string }[]
    readonly task?: { readonly state?: string; readonly for?: string | null; readonly blockedBy?: readonly { readonly thread?: string; readonly by?: string }[] } | null
  }
  readonly replies?: readonly Post[]
  readonly labelChanges?: readonly Change[]
}

export function buildable(read: Read, mover: string | undefined): boolean {
  const verdict = verdictOf(read)
  const handover = handoverOf(read)
  const handedAt = handover?.at ?? ''
  const reviewer = verdict?.by?.actor
  const working = [mover, read.message?.task?.for, handover?.by?.actor]
  const reviewed = verdict?.value === 'accepted' && (verdict.at ?? '') > handedAt && !working.includes(reviewer)
  return reviewed || answered(read)
}

// A parent is a thread its own assignee blocked on this task, so naming an approved thread alone approves nothing.
export function approvedInParent(read: Read, named: readonly string[]): boolean {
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
export function shipped(read: Read): string[] {
  const lists = [...(read.message?.text ?? '').matchAll(/^Ships:.*(?:\n+[ \t]*[-*] .*)*/gm)].map((match) => match[0]).join('\n')
  return [...new Set([...lists.matchAll(/#(th_[a-z0-9]+)/g)].map((match) => match[1] as string))]
}

// What keeps a thread out of a release, or undefined when it can ship.
export function lackOf(id: string, mover: string | undefined, named: readonly string[]): string | undefined {
  const read = readOf(id, named)
  if (!approvedToShip(read, mover, named)) return 'was never approved'
  return read?.message?.task?.state === 'completed' ? undefined : 'is not complete'
}

// A completed part of an approved thread no longer links to it, so its own move to build is what still shows the approval.
function approvedToShip(read: Read | undefined, mover: string | undefined, named: readonly string[]): boolean {
  if (read === undefined || rejected(read)) return false
  const steps = (read.labelChanges ?? []).filter((change) => change.label === 'stage').map((change) => change.value)
  const built = steps.lastIndexOf('build') > Math.max(steps.lastIndexOf('design'), steps.lastIndexOf('review'))
  return built || buildable(read, mover) || approvedInParent(read, named)
}

export function rejected(read: Read): boolean {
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

export function readOf(thread: string, named: readonly string[]): Read | undefined {
  const run = Bun.spawnSync(['cmod', 'board', ...named, 'read', thread.replace(/^#/, ''), '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}
