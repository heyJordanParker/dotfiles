import { basename, dirname, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { askCmod } from './cmod.ts'
import { unquoted, withoutCode } from './prose.ts'

const THREAD_SUFFIX = /-[0-9a-f]{8}(?:-[0-9a-z]+)+$/

export const SHARED_CHANNELS: ReadonlySet<string> = new Set(['how-we-work'])

const BOARD_WRITES: readonly (readonly string[])[] = [['post'], ['reply'], ['edit'], ['schedule'], ['tasks', 'create'], ['tasks', 'block'], ['tasks', 'complete']]

export type Post = { readonly id?: string; readonly text?: string; readonly replyTo?: string | null; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string; readonly handle?: string; readonly name?: string } }

export type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }

export type Thread = Post & {
  readonly channel?: string
  readonly labels?: Readonly<Record<string, string>>
  readonly task?: { readonly state?: string; readonly for?: string | null; readonly claim?: { readonly actor?: string } | null } | null
}

export type Read = { readonly message?: Thread; readonly replies?: readonly Post[]; readonly labelChanges?: readonly Change[] }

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

export function isBoardWrite(command: { readonly program: string; readonly args: readonly string[] }): boolean {
  return command.program === 'cmod' && command.args[0] === 'board' && BOARD_WRITES.some((words) => words.every((word, index) => command.args[index + 1] === word))
}

// A post's text as the shell hands it over: `"$(cat <file>)"` becomes the file's text, from the heredoc that writes the file in the same command, or from the disk.
export function postedText(arg: string, line: string): string {
  return arg.replace(/\$\(\s*(?:cat\s|<)\s*"?([^\s")]+)"?\s*\)/g, (_, file: string) => heredocInto(file, line) ?? fileText(file, line))
}

// A command's arguments with every file it posts opened. A check on what a post says reads these, never the command's own arguments.
export function postedArgs(command: { readonly args: readonly string[] }, line: string): readonly string[] {
  return command.args.map((arg) => postedText(arg, line))
}

function heredocInto(file: string, line: string): string | undefined {
  return [...line.matchAll(/^(.*)<<-?\s*(['"]?)(\w+)\2(.*)\n([\s\S]*?)\n\s*\3\s*$/gm)].find(([, before = '', , , after = '']) => (before + after).includes(file))?.[5]
}

function fileText(file: string, line: string): string {
  const path = withVariables(file, line).replace(/^~/, homedir())
  try {
    return readFileSync(path, 'utf8')
  } catch {
    return ''
  }
}

// A word with each variable the same command line sets replaced by its value.
export function withVariables(word: string, line: string): string {
  return word.replace(/\$\{?(\w+)\}?/g, (name, variable: string) => new RegExp(`(?:^|[\\s;])${variable}="?([^\\s;"]+)`).exec(line)?.[1] ?? name)
}

export function isThreadId(word: string): boolean {
  return /^#?(?:[0-9a-f]{8}-|th_)/.test(word)
}

export function hasMention(text: string): boolean {
  return /@\[person|@[0-9a-f]{8}\b(?!-)/.test(withoutCode(text))
}

const JORDAN = /@(?:\[person(?:\+(?:person|jordan))?\]|person(?:\+(?:person|jordan))?|jordan)(?![\w+\-\]])/i

export function mentionsJordan(text: string): boolean {
  return JORDAN.test(unquoted(text))
}

// Only `@[person]` reaches him. The Board reads `@[person+jordan]` as an agent of that name, and `@jordan` as plain text.
export function mistagsJordan(text: string): boolean {
  return [...unquoted(text).matchAll(new RegExp(JORDAN.source, 'gi'))].some(([tag]) => tag !== '@[person]')
}

// The Board reads one of the first three words as a question to him, and /board gives the other two to an answer and to finished work.
export function saysWhatJordanGets(text: string): boolean {
  return /(?<![\w#/&[])#(?:proposal|question|options|answer|report)(?![\w:/-])/i.test(unquoted(text))
}

export function reportsToJordan(text: string): boolean {
  return mentionsJordan(text) && /(?<![\w#/&[])#report(?![\w:/-])/i.test(unquoted(text))
}

export function mentionsAgent(text: string): boolean {
  return hasMention(text.replace(new RegExp(JORDAN.source, 'gi'), ''))
}

// A command can name another Board than the one every session shares.
export function boardNamed(command: string): readonly string[] {
  const board = /(?:^|\s)CMOD_BOARD=(\S+)/.exec(command)?.[1]
  return board === undefined ? [] : ['--board', board]
}

export async function readOf(thread: string, board: readonly string[] = []): Promise<Read | undefined> {
  const id = thread.replace(/^#/, '')
  return ask(board, ['read', id], 'thread', null, id)
}

export async function readThread(thread: string, board: readonly string[] = []): Promise<Thread | undefined> {
  return (await readOf(thread, board))?.message
}

export async function threadsAt(channel: string, stage: string, board: readonly string[]): Promise<readonly Thread[]> {
  const label = `stage=${stage}`
  const page = await ask<{ readonly threads?: readonly { readonly message: Thread }[] }>(board, ['read', channel, '--label', label, '--limit', '50'], 'threads', null, { channel, label: [label], limit: 50 })
  return (page?.threads ?? []).map(({ message }) => message)
}

export async function boardReader(session: string): Promise<string | undefined> {
  const inbox = await askCmod<{ readonly items?: readonly { readonly reader?: unknown }[] }>('Board.inboxItems', session, { limit: 1 })
  const reader = inbox?.items?.[0]?.reader
  return typeof reader === 'string' && reader.includes('+') ? reader : undefined
}

export function ownerOf(thread: Thread): string | undefined {
  return thread.task?.for ?? thread.by?.actor
}

// Asks the Board by session, because an empty inbox names no reader.
export async function isAssignee(thread: string, channel: string, session: string | undefined, board: readonly string[] = []): Promise<boolean> {
  if (session === undefined) return false
  const page = await ask<{ readonly tasks?: readonly Thread[] }>(board, ['tasks', channel, '--for', session, '--state', 'all', '--limit', '500'], 'tasksList', null, { channel, for: session, state: 'all', limit: 500 })
  return (page?.tasks ?? []).some((task) => task.id === thread.replace(/^#/, ''))
}

// The running cmod answers in a few milliseconds, where starting its program takes about 100, and the program marks
// what it reads as read for Jordan when no session starts it. Only the program opens a Board of its own.
async function ask<Answer>(board: readonly string[], command: readonly string[], method: string, ...params: unknown[]): Promise<Answer | undefined> {
  const name = board[1] ?? process.env.CMOD_BOARD
  if (!name) return askCmod<Answer>(`Board.${method}`, ...params)
  const run = Bun.spawn(['cmod', 'board', '--board', name, ...command, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  const answer = await new Response(run.stdout).text()
  return (await run.exited) === 0 ? JSON.parse(answer) : undefined
}
