// Reads whether a Board thread may be built, and whether it may ship.

import { readOf, recordOf, threadsAt } from './board.ts'
import type { Change, Post, Read } from './board.ts'
import { askCmod } from './cmod.ts'
import { threadsAfter, threadsIn } from './references.ts'
import { commitsSinceLastVersion, onlyRaisesTheVersion } from './releases.ts'

export function buildable(read: Read): boolean {
  const verdict = verdictOf(read)
  const handover = handoverOf(read)
  const handedAt = handover?.at ?? ''
  const reviewer = verdict?.by?.actor
  const working = [read.message?.task?.for, handover?.by?.actor]
  const reviewed = verdict?.value === 'accepted' && (verdict.at ?? '') > handedAt && !working.includes(reviewer)
  return reviewed || answered(read)
}

// A part names its design's thread on a "Part of:" line of its first post, and is built on that design's accept,
// while that design is not back at shape or design.
export async function partOfAccepted(read: Read): Promise<boolean> {
  if (handoverOf(read) !== undefined) return false
  const id = threadsAfter(/^Part of:\s*/gm, recordOf(read)?.text ?? '')[0]
  const parent = id === undefined ? undefined : await readOf(id)
  if (parent === undefined) return false
  return !['shape', 'design'].includes(parent.message?.labels?.stage ?? '') && buildable(parent)
}

// When the orchestrator accepted a thread's proof, or undefined while nobody did. A thread keeps an older verdict on its design,
// so every commit that verdict never saw is newer than it.
export async function proofAcceptedAt(read: Read | undefined): Promise<string | undefined> {
  const verdict = read && verdictOf(read)
  if (read?.message?.labels?.stage !== 'verify' || verdict?.value !== 'accepted') return undefined
  return (await isBuilder(verdict.by?.actor)) ? undefined : verdict.at
}

// A builder pushes from the computer it runs on, so a session this computer's cmod doesn't know is never the builder.
async function isBuilder(actor = ''): Promise<boolean> {
  const session = await askCmod<{ readonly roles?: readonly { readonly name?: string }[] }>('Sessions.session', actor.replace(/^person\+/, ''))
  return session !== undefined && !(session.roles ?? []).some(({ name }) => name === 'orchestrator')
}

// The threads on the first post's "Ships:" line, or in the list under it.
export function shipped(read: Read): string[] {
  const lists = [...(recordOf(read)?.text ?? '').matchAll(/^Ships:.*(?:\n+[ \t]*[-*] .*)*/gm)].map((match) => match[0]).join('\n')
  return [...new Set(threadsIn(lists))]
}

// What keeps a thread out of a release, or undefined when it can ship.
async function lackOf(id: string): Promise<string | undefined> {
  const read = await readOf(id)
  if (!(await approvedToShip(read))) return 'was never approved'
  return read?.message?.task?.state === 'completed' ? undefined : 'is not complete'
}

// Its own move to build still shows the approval once its design's thread has moved on.
async function approvedToShip(read: Read | undefined): Promise<boolean> {
  if (read === undefined || rejected(read)) return false
  const steps = (read.labelChanges ?? []).filter((change) => change.label === 'stage').map((change) => change.value)
  const built = steps.lastIndexOf('build') > Math.max(steps.lastIndexOf('shape'), steps.lastIndexOf('design'), steps.lastIndexOf('review'))
  return built || buildable(read) || partOfAccepted(read)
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

// The first post Jordan wrote asks for the work, so only a reply of his answers a design that never went to review.
function answered(read: Read): boolean {
  const handover = handoverOf(read)
  return answeredSince(read, handover?.at ?? '', handover !== undefined)
}

function answeredSince(read: Read, at: string, first = true): boolean {
  return [...(first ? [read.message as Post] : []), ...(read.replies ?? [])].some((post) => post.author?.kind === 'person' && post.by?.actor === 'person' && (post.createdAt ?? '') > at)
}

// Each thread a release ships that can't ship yet, with what it lacks.
export async function unfinishedOf(ships: readonly string[]): Promise<readonly (readonly [id: string, lack: string])[]> {
  const lacks = await Promise.all(ships.map(async (id) => [id, await lackOf(id)] as const))
  return lacks.flatMap(([id, lack]) => (lack === undefined ? [] : [[id, lack] as const]))
}

// Why a commit may not go out as a version of its project, or undefined when a release thread lists all it ships as finished.
export async function releaseLack(project: string, folder: string, commit: string): Promise<string | undefined> {
  const release = await releaseThread(project)
  if (release === undefined) return 'No open thread at build or verify lists what it ships under `Ships:`.'
  const ships = shipped(release)
  const unfinished = await unfinishedOf(ships)
  if (unfinished.length > 0) return `Its thread lists ${unfinished.map(([id, lack]) => `@${id}, which ${lack}`).join(', and ')}.`
  const text = release.message?.text ?? ''
  const named = new Set(ships)
  const left = commitsSinceLastVersion(folder, commit).filter((added) => {
    const { id, subject, body } = added
    const isNamed = threadIdsIn(`${subject}\n${body}`).some((thread) => named.has(thread))
    return !isNamed && !text.includes(id.slice(0, 7)) && !onlyRaisesTheVersion(folder, added)
  })
  return left.length === 0 ? undefined : `It holds commits that its thread @${release.message?.id} leaves out: ${left.map(({ id, subject }) => `${id.slice(0, 7)} "${subject}"`).join(', ')}.`
}

// A reply's id names a post, never its thread.
function threadIdsIn(text: string): readonly string[] {
  return text.match(/\bth_[a-z0-9]+\b(?!-)/g) ?? []
}

async function releaseThread(project: string): Promise<Read | undefined> {
  // The commit that raises the version reaches the development branch as its own thread's, which is at verify by then.
  const open = await Promise.all(['build', 'verify'].map((stage) => threadsAt(project, stage)))
  const releases = open.flat().filter(({ text }) => /^Ships:/m.test(text ?? ''))
  const reads = await Promise.all(releases.map(({ id = '' }) => readOf(id)))
  return reads.find((read) => read?.message?.task?.state !== undefined && !['completed', 'canceled'].includes(read.message.task.state) && shipped(read).length > 0)
}
