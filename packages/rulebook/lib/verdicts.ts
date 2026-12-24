// Reads whether a Board thread may be built, and whether it may ship.

type Post = { readonly text?: string; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string } }
type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }
export type Read = {
  readonly message?: Post & {
    readonly id?: string
    readonly labels?: Readonly<Record<string, string>>
    readonly task?: { readonly state?: string; readonly for?: string | null } | null
  }
  readonly replies?: readonly Post[]
  readonly labelChanges?: readonly Change[]
}

export function buildable(read: Read): boolean {
  const verdict = verdictOf(read)
  const handover = handoverOf(read)
  const handedAt = handover?.at ?? ''
  const reviewer = verdict?.by?.actor
  const working = [read.message?.task?.for, handover?.by?.actor]
  const reviewed = verdict?.value === 'accepted' && (verdict.at ?? '') > handedAt && !working.includes(reviewer)
  return reviewed || answered(read)
}

// Its orchestrator accepts a design it never handed to review. A part names its design's thread on a "Part of:" line of its first post,
// and waits while that design waits for its own verdict or went back to design.
export function acceptedByOwner(read: Read, named: readonly string[]): boolean {
  if (handoverOf(read) !== undefined) return false
  const id = /^Part of:\s*[#@](th_[a-z0-9]+)/m.exec(read.message?.text ?? '')?.[1]
  const parent = id === undefined ? undefined : readOf(id, named)
  if (parent === undefined || handoverOf(parent) === undefined) return true
  return parent.message?.labels?.stage !== 'design' && buildable(parent)
}

const BEFORE_BUILD: ReadonlySet<string> = new Set(['triage', 'backlog', 'todo', 'design', 'review'])

// Whether a thread's design still waits to be accepted, so nothing it builds is pushed yet.
export function waitsForBuild(read: Read): boolean {
  const { labels, task } = read.message ?? {}
  return task?.state !== 'completed' && BEFORE_BUILD.has(labels?.stage ?? '') && !buildable(read)
}

// The threads on the first post's "Ships:" line, or in the list under it.
export function shipped(read: Read): string[] {
  const lists = [...(read.message?.text ?? '').matchAll(/^Ships:.*(?:\n+[ \t]*[-*] .*)*/gm)].map((match) => match[0]).join('\n')
  return [...new Set([...lists.matchAll(/[#@](th_[a-z0-9]+)/g)].map((match) => match[1] as string))]
}

// What keeps a thread out of a release, or undefined when it can ship.
export function lackOf(id: string, named: readonly string[]): string | undefined {
  const read = readOf(id, named)
  if (!approvedToShip(read, named)) return 'was never approved'
  return read?.message?.task?.state === 'completed' ? undefined : 'is not complete'
}

// Its own move to build still shows the approval once its design's thread has moved on.
function approvedToShip(read: Read | undefined, named: readonly string[]): boolean {
  if (read === undefined || rejected(read)) return false
  const steps = (read.labelChanges ?? []).filter((change) => change.label === 'stage').map((change) => change.value)
  const built = steps.lastIndexOf('build') > Math.max(steps.lastIndexOf('design'), steps.lastIndexOf('review'))
  return built || buildable(read) || acceptedByOwner(read, named)
}

// Jordan has the last word, so his answer after a rejection lifts it.
export function rejected(read: Read): boolean {
  const verdict = verdictOf(read)
  return verdict?.value === 'rejected' && !answeredSince(read, verdict.at ?? '')
}

function verdictOf(read: Read): Change | undefined {
  return (read.labelChanges ?? []).filter((change) => change.label === 'verdict').at(-1)
}

function handoverOf(read: Read): Change | undefined {
  return (read.labelChanges ?? []).filter((change) => change.label === 'stage' && change.value === 'review').at(-1)
}

function answered(read: Read): boolean {
  return answeredSince(read, handoverOf(read)?.at ?? '')
}

function answeredSince(read: Read, at: string): boolean {
  return [read.message as Post, ...(read.replies ?? [])].some((post) => post.author?.kind === 'person' && post.by?.actor === 'person' && (post.createdAt ?? '') > at)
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
