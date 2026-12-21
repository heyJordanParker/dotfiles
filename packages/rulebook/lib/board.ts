import { basename, dirname, join, resolve } from 'node:path'
import { existsSync, readFileSync, statSync } from 'node:fs'

const THREAD_SUFFIX = /-[0-9a-f]{8}(?:-[0-9a-z]+)+$/

export const SHARED_CHANNELS: ReadonlySet<string> = new Set(['how-we-work', 'loops'])

export type Thread = {
  readonly channel?: string
  readonly labels?: Readonly<Record<string, string>>
  readonly by?: { readonly actor?: string }
  readonly task?: { readonly for?: string | null; readonly claim?: { readonly actor?: string } | null } | null
}

export function projectChannel(folder: string): string | undefined {
  for (let dir = folder; dir !== dirname(dir); dir = dirname(dir)) {
    if (existsSync(join(dir, '.git'))) return basename(worktreeRepository(dir) ?? dir).replace(THREAD_SUFFIX, '')
  }
  return undefined
}

// A worktree's .git is a file whose gitdir line points at <repository>/.git/worktrees/<name>.
function worktreeRepository(dir: string): string | undefined {
  const dotGit = join(dir, '.git')
  if (!statSync(dotGit).isFile()) return undefined
  const gitdir = /^gitdir:\s*(.+)$/m.exec(readFileSync(dotGit, 'utf8'))?.[1]?.trim()
  if (gitdir === undefined) return undefined
  const match = /^(.*)\/\.git\/worktrees\/[^/]+\/?$/.exec(resolve(dir, gitdir))
  return match?.[1]
}

export function hasMention(text: string): boolean {
  return /@\[person|@[0-9a-f]{8}\b/.test(text)
}

export function boardJson(args: readonly string[]): any {
  return json(['cmod', 'board', ...args])
}

export function readThread(thread: string, board: readonly string[] = []): Thread | undefined {
  return json(['cmod', 'board', ...board, 'read', thread.replace(/^#/, ''), '--json'])?.message
}

export function boardReader(session: string | undefined, board: readonly string[] = []): string | undefined {
  const env = session === undefined ? process.env : { ...process.env, CLAUDE_CODE_SESSION_ID: session }
  const reader = json(['cmod', 'board', ...board, 'inbox', '--limit', '1', '--json'], env)?.items?.[0]?.reader
  return typeof reader === 'string' && reader.includes('+') ? reader : undefined
}

export function ownerOf(thread: Thread): string | undefined {
  return thread.task?.for ?? thread.by?.actor
}

export function isAssignee(thread: Thread, reader: string | undefined): boolean {
  return reader !== undefined && (thread.task?.for === reader || thread.task?.claim?.actor === reader)
}

function json(argv: string[], env: Record<string, string | undefined> = process.env): any {
  const run = Bun.spawnSync(argv, { stdout: 'pipe', stderr: 'ignore', env })
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}

export function isPlan(text: string): boolean {
  return /^[\s#*-]*(Modules|Capability changes|UX changes|Architecture)\b/m.test(text)
}
