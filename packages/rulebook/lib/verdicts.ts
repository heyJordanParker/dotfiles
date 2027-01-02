// Reads whether a Board thread may be built, and whether it may ship.

import { readOf, threadsAt, threadsLabeled } from './board.ts'
import type { Change, Post, Read, Thread } from './board.ts'
import { askCmod } from './cmod.ts'
import { commitsSinceLastVersion, mergedBy, onlyRaisesTheVersion } from './releases.ts'

// Its orchestrator hands Jordan the designs he reviews, at stage=review, and builds the rest itself, @th_54ohntjnhv4n-ada0pj.
// A thread handed to review builds only on his verdict or a reply of his after the last handover. His first post asks for
// the work, and never reviews it.
export function buildable(read: Read): boolean {
  const handover = handoverOf(read)
  if (handover === undefined) return true
  const handedAt = handover.at ?? ''
  const verdict = verdictOf(read)
  const accepted = verdict?.value === 'accepted' && verdict.by?.actor === 'person' && (verdict.at ?? '') > handedAt
  return accepted || answeredSince(read, handedAt, false)
}

// When the orchestrator accepted a thread's proof, or undefined while nobody did. A thread keeps an older verdict on its design,
// so every commit that verdict never saw is newer than it.
export async function proofAcceptedAt(read: Read | undefined): Promise<string | undefined> {
  const verdict = read && verdictOf(read)
  if (read?.message?.labels?.stage !== 'verify' || verdict?.value !== 'accepted') return undefined
  return (await isBuilder(verdict.by?.actor)) ? undefined : verdict.at
}

// A builder holds the builder role, and pushes from the computer it runs on, so a session this computer's cmod doesn't know
// is never the builder. Whoever else owns the thread, such as an orchestrator or the context engineer, accepts its proof.
async function isBuilder(actor = ''): Promise<boolean> {
  const session = await askCmod<{ readonly roles?: readonly { readonly name?: string }[] }>('Sessions.session', actor.replace(/^person\+/, ''))
  return (session?.roles ?? []).some(({ name }) => name === 'builder')
}

// A release thread's title names it as a release with its version, such as "Release 3.14".
export function isRelease(thread: Thread | undefined): boolean {
  return versionOf(thread) !== undefined
}

function versionOf(thread: Thread | undefined): string | undefined {
  return /^\W*release\b.*?(\d+(?:\.\d+)+)/i.exec(thread?.title ?? thread?.text?.split('\n')[0] ?? '')?.[1]
}

// The threads that go out in a release: each thread of its channel labeled release=<its version> when it started.
export async function releaseMembers(read: Read): Promise<readonly string[]> {
  const { id, channel } = read.message ?? {}
  if (channel === undefined) return []
  const members = await threadsLabeled(channel, `release=${versionOf(read.message)}`)
  return members.flatMap((member) => (member.id === undefined || member.id === id ? [] : [member.id]))
}

// What keeps a thread out of a release, or undefined when it can ship. Its build already waited for Jordan's review where it
// had a design, and a bug fix needs none, so a completed thread ships: a task completed, or a plain post closed as completed.
async function lackOf(id: string): Promise<string | undefined> {
  const thread = (await readOf(id))?.message
  return thread?.task?.state === 'completed' || thread?.closed?.as === 'completed' ? undefined : 'is not complete'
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

function answeredSince(read: Read, at: string, first = true): boolean {
  return [...(first ? [read.message as Post] : []), ...(read.replies ?? [])].some((post) => post.author?.kind === 'person' && post.by?.actor === 'person' && (post.createdAt ?? '') > at)
}

// Each thread a release ships that can't ship yet, with what it lacks.
export async function unfinishedOf(ships: readonly string[]): Promise<readonly (readonly [id: string, lack: string])[]> {
  const lacks = await Promise.all(ships.map(async (id) => [id, await lackOf(id)] as const))
  return lacks.flatMap(([id, lack]) => (lack === undefined ? [] : [[id, lack] as const]))
}

// A commit written before this check began named its thread by no rule, so it goes out unjudged, @th_3idxcfiwypo4-b0qmpj.
const NAMED_SINCE = Date.parse('2026-12-30T13:10:35Z')

// Why a commit may not go out as a version of its project, or undefined when every commit it adds names a finished thread.
// A bugfix goes out at once. A release thread at build or verify goes out whole, so a version that holds one of its threads
// waits for all of them, and a patch cherry-picked onto the last version's tag holds none.
export async function releaseLack(project: string, folder: string, commit: string): Promise<string | undefined> {
  // A commit is named by its own message, or by the merge that brought it to the development branch.
  const merged = mergedBy(folder, commit)
  const added = commitsSinceLastVersion(folder, commit).filter((one) => Date.parse(one.writtenAt) >= NAMED_SINCE && !onlyRaisesTheVersion(folder, one)).map((one) => ({ ...one, threads: threadIdsIn(`${one.subject}\n${one.body}\n${merged.get(one.id) ?? ''}`) }))
  const loose = added.filter(({ threads }) => threads.length === 0)
  if (loose.length > 0) return `It holds commits that name no thread: ${loose.map(({ id, subject }) => `${id.slice(0, 7)} "${subject}"`).join(', ')}.`
  const named = [...new Set(added.flatMap(({ threads }) => threads))]
  const release = await releaseThread(project)
  const members = release === undefined ? [] : await releaseMembers(release)
  const whole = members.some((member) => named.includes(member)) ? members : []
  const unfinished = await unfinishedOf([...new Set([...named, ...whole])])
  if (unfinished.length === 0) return undefined
  return `It holds ${unfinished.map(([id, lack]) => `@${id}, which ${lack}`).join(', and ')}${whole.length > 0 ? `, and goes out as @${release?.message?.id} whole` : ''}.`
}

// A reply's id names a post, never its thread.
function threadIdsIn(text: string): readonly string[] {
  return text.match(/\bth_[a-z0-9]+\b(?!-)/g) ?? []
}

async function releaseThread(project: string): Promise<Read | undefined> {
  // The commit that raises the version reaches the development branch as its own thread's, which is at verify by then.
  const open = await Promise.all(['build', 'verify'].map((stage) => threadsAt(project, stage)))
  const release = open.flat().find((thread) => isRelease(thread) && !['completed', 'canceled'].includes(thread.task?.state ?? 'completed'))
  return release?.id === undefined ? undefined : readOf(release.id)
}
