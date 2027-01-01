import { basename, dirname, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { askCmod } from './cmod.ts'
import { unquoted } from './prose.ts'
import { mentionsJordan } from './references.ts'

const THREAD_SUFFIX = /-[0-9a-f]{8}(?:-[0-9a-z]+)+$/

export const SHARED_CHANNELS: ReadonlySet<string> = new Set(['how-we-work'])

const BOARD_WRITES: readonly (readonly string[])[] = [['post'], ['reply'], ['edit'], ['schedule'], ['tasks', 'create'], ['tasks', 'block'], ['tasks', 'complete']]

export type Post = { readonly id?: string; readonly text?: string; readonly replyTo?: string | null; readonly createdAt?: string; readonly by?: { readonly actor?: string }; readonly author?: { readonly kind?: string; readonly handle?: string; readonly name?: string }; readonly references?: readonly { readonly kind?: string; readonly id?: string }[] }

export type Change = { readonly label?: string; readonly value?: string; readonly at?: string; readonly by?: { readonly actor?: string } }

export type Thread = Post & {
  readonly channel?: string
  readonly title?: string
  readonly labels?: Readonly<Record<string, string>>
  readonly task?: { readonly state?: string; readonly for?: string | null; readonly claim?: { readonly actor?: string } | null } | null
  readonly closed?: { readonly as?: string } | null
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

// Whether the Board has a project's channel. While the Board doesn't answer, every project counts as one of ours.
export async function hasChannel(channel: string): Promise<boolean> {
  const listed = await askCmod<{ readonly channels?: readonly { readonly path?: string }[] }>('Board.channels', RULEBOOK)
  return listed?.channels === undefined || listed.channels.some(({ path }) => path === channel)
}

// The agent of a direct message, which is the channel `dm/<agent id>`. The person is its other member.
export function directAgent(channel: string): string | undefined {
  return /^dm\/(ag_[0-9a-z]+)$/.exec(channel)?.[1]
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

// The line that names the post where Jordan said yes, in a commit message or in a thread's first post.
export const APPROVED = /^Approved:\s*@?#?(th_[0-9a-z]+-[0-9a-z]+)\s*$/m

export function byJordan(post: Post | undefined): boolean {
  return post?.author?.kind === 'person' && post.by?.actor === 'person'
}

export function isThreadId(word: string): boolean {
  return /^#?(?:[0-9a-f]{8}-|th_)/.test(word)
}

// The Board reads one of the first three words as a question to him, and /board gives the other two to an answer and to finished work.
export function saysWhatJordanGets(text: string): boolean {
  return /(?<![\w#/&[])#(?:proposal|question|options|answer|report)(?![\w:/-])/i.test(unquoted(text))
}

export function reportsToJordan(text: string): boolean {
  return mentionsJordan(text) && /(?<![\w#/&[])#report(?![\w:/-])/i.test(unquoted(text))
}

// The two a direct message brings him. A report and a Proposal stay in the thread of their work.
export function tagsJordanInDirect(text: string): boolean {
  return /(?<![\w#/&[])#(?:question|answer)(?![\w:/-])/i.test(unquoted(text)) && !/(?<![\w#/&[])#(?:proposal|options|report)(?![\w:/-])/i.test(unquoted(text))
}

// The Board holds the task of a thread on him from such a reply on, as a block does.
export function asksJordan(text: string): boolean {
  return mentionsJordan(text) && /(?<![\w#/&[])#(?:proposal|question|options)(?![\w:/-])/i.test(unquoted(text))
}

// Who rulebook's own reads are from. The program would mark what it reads as read, and take about 100 ms to start.
const RULEBOOK = { account: 'app+rulebook' }

export async function readOf(thread: string): Promise<Read | undefined> {
  return askCmod('Board.thread', RULEBOOK, thread.replace(/^#/, ''))
}

export async function readThread(thread: string): Promise<Thread | undefined> {
  return (await readOf(thread))?.message
}

// The post that holds a thread's triage lines, its cause, and its design. Jordan's words stay as he wrote them, so on a thread he started it is the Owner's first reply.
export function recordOf(read: Read | undefined): Post | undefined {
  const thread = read?.message
  if (thread?.author?.kind !== 'person') return thread
  const owner = ownerOf(thread)
  return read?.replies?.find((reply) => reply.by?.actor === owner)
}

export async function threadsAt(channel: string, stage: string): Promise<readonly Thread[]> {
  return threadsLabeled(channel, `stage=${stage}`)
}

export async function threadsLabeled(channel: string, label: string): Promise<readonly Thread[]> {
  const page = await askCmod<{ readonly threads?: readonly { readonly message: Thread }[] }>('Board.threads', RULEBOOK, { channel, label: [label], limit: 500 })
  return (page?.threads ?? []).map(({ message }) => message)
}

export async function boardReader(session: string): Promise<string | undefined> {
  const inbox = await askCmod<{ readonly items?: readonly { readonly reader?: unknown }[] }>('Board.inboxItems', { account: `person+${session}` }, { limit: 1 })
  const reader = inbox?.items?.[0]?.reader
  return typeof reader === 'string' && reader.includes('+') ? reader : undefined
}

export function ownerOf(thread: Thread): string | undefined {
  return thread.task?.for ?? thread.by?.actor
}

// Asks the Board by session, because an empty inbox names no reader.
export async function isAssignee(thread: string, channel: string, session: string | undefined): Promise<boolean> {
  if (session === undefined) return false
  const page = await askCmod<{ readonly tasks?: readonly Thread[] }>('Board.tasksList', RULEBOOK, { channel, for: session, state: 'all', limit: 500 })
  return (page?.tasks ?? []).some((task) => task.id === thread.replace(/^#/, ''))
}
