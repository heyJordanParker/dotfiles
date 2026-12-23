import { boardJson } from './board.ts'

// One message Jordan typed, in a session or on the Board, with each tag also written as the name he sees.
export type Said = { readonly id: string; readonly text: string; readonly tags: Readonly<Record<string, string>> }

type Reference = { readonly kind?: string; readonly start?: number; readonly end?: number; readonly label?: string }
type Post = { readonly id?: string; readonly text?: string; readonly references?: readonly Reference[]; readonly by?: { readonly actor?: string } }
type Message = { readonly id?: string; readonly type?: string; readonly text?: string; readonly from?: { readonly type?: string } }

const CITE = /<cite>\s*(?:jordan|you)\b([^<]*)<\/cite>/gi

const SOURCE = /^,\s*\d\d-\d\d(?:,\s*(?:([0-9a-f-]{36})\/([0-9a-f-]{36})|#(th_[0-9a-z-]+)))?\s*$/

const CUT = /\[?(?:\.\.\.|…)\]?/

export type Quote = { readonly lines: readonly string[]; readonly source: { readonly session?: string; readonly message?: string; readonly post?: string } | undefined; readonly raw: string }

export function quotesOfJordan(text: string): Quote[] {
  const lines = text.split('\n')
  return lines.flatMap((line, index) =>
    [...line.matchAll(CITE)].map((match) => {
      const found = SOURCE.exec(match[1] ?? '')
      const quoted = quotedAbove(lines, index)
      const source = found === null ? undefined : { session: found[1], message: found[2], post: found[3] }
      return { lines: quoted, source, raw: [...quoted.map((each) => `> ${each}`), line].join('\n').replace(/^>[ \t]*/gm, '>') }
    }),
  )
}

function quotedAbove(lines: readonly string[], cite: number): string[] {
  const quote: string[] = []
  for (let index = cite - 1; index >= 0; index--) {
    const line = lines[index] ?? ''
    if (!line.startsWith('>') || /<\/cite>/.test(line)) break
    quote.unshift(line.replace(/^>\s?/, ''))
  }
  return quote
}

export function postsOfJordan(id: string, board: readonly string[]): Said[] {
  const read = boardJson([...board, 'read', id.replace(/^#/, ''), '--json'])
  const posts: readonly Post[] = read ? [read.message, ...(read.replies ?? [])] : []
  return posts.filter((post) => post?.by?.actor === 'person').map((post) => {
    const text = post.text ?? ''
    const tags = (post.references ?? []).filter(({ kind, label }) => kind === 'agent' && label).map(({ start = 0, end = 0, label }) => [text.slice(start, end), `@${label}`])
    return { id: post.id ?? '', text, tags: Object.fromEntries(tags) }
  })
}

export function saidThisTurn(session: string): Said[] {
  if (session === '') return []
  const [last] = (json(['cmod', 'sessions', 'read', 'turns', session, '--last', '1', '--json']) as { prompt?: { id?: string } }[] | undefined) ?? []
  const turn = last?.prompt?.id
  if (turn === undefined || startedBySession(session, turn)) return []
  const messages = json(['cmod', 'sessions', 'read', 'messages', session, '--turn', turn, '--json']) as Message[] | undefined
  return (messages ?? []).filter((each) => each.type === 'prompt' && each.from?.type === 'person').map(typed)
}

export function saidIn(session: string, id: string): Said[] {
  const messages = json(['cmod', 'sessions', 'read', 'messages', session, '--json', '--around', id, '-C', '1']) as Message[] | undefined
  const message = messages?.find((each) => each.id === id)
  return message?.from?.type !== 'person' || startedBySession(session, id) ? [] : [typed(message)]
}

function typed(message: Message): Said {
  return { id: message.id ?? '', text: (message.text ?? '').replace(/\[Image #\d+\]/g, ''), tags: {} }
}

// What a quote leaves out before its first word and after its last, unless "..." stands there. Undefined when the
// quote holds other words than the message, or skips some in between with no "..." in their place.
export function leftOut(quote: readonly string[], said: Said): { readonly before: string; readonly after: string } | undefined {
  const whole = plain(said.text, said)
  const parts = plain(quote.join('\n'), said).split(CUT).map((part) => part.trim())
  let from = 0
  let start: number | undefined
  let end = 0
  for (const part of parts.filter((each) => each !== '')) {
    const at = whole.toLowerCase().indexOf(part.toLowerCase(), from)
    if (at < 0) return undefined
    start ??= at
    from = end = at + part.length
  }
  if (start === undefined) return undefined
  return { before: parts[0] === '' ? '' : whole.slice(0, start).trim(), after: parts.at(-1) === '' ? '' : whole.slice(end).trim() }
}

// The parts of his post that no quote of these answers holds. A cut marked "..." counts only in the answer being written,
// and only when that answer names the thread, post, or agent that has the part. A line he pasted from an agent's post in
// the thread is not his, and a tag alone asks nothing.
export function unanswered(answer: string, earlier: readonly string[], said: Said, agents: readonly string[] = []): string[] {
  const pasted = agents.map((text) => unstyled(text))
  const isPasted = (line: string) => line.trim().split(/\s+/).length >= 4 && pasted.some((text) => text.includes(unstyled(line)))
  const own = said.text.split('\n').filter((line) => !line.startsWith('>') && !isPasted(line)).join('\n')
  const whole = plain(own, said).toLowerCase()
  const open = Array.from(whole, () => true)
  const close = (from: number, to: number) => open.fill(false, from, to)
  for (const part of earlier.flatMap((text) => partsOf(text, said))) {
    const at = part.words === '' ? -1 : whole.indexOf(part.words)
    if (at >= 0) close(at, at + part.words.length)
  }
  const mayCut = /#th_|@\w|@\[person\+/.test(answer.replace(/^>.*$/gm, ''))
  let end = 0
  let cut = false
  for (const { words, afterCut } of partsOf(answer, said)) {
    cut ||= afterCut
    if (words === '') continue
    const at = whole.indexOf(words, end)
    const found = at < 0 ? whole.indexOf(words) : at
    if (found < 0) continue
    if (cut && mayCut && found >= end) close(end, found)
    close(found, found + words.length)
    end = found + words.length
    cut = false
  }
  if (cut && mayCut) close(end, whole.length)
  const text = plain(own, said)
  return open.map((isOpen, index) => (isOpen ? text[index] : '\n')).join('').split(/\n+/).map((part) => part.trim()).filter((part) => /[\p{L}\p{N}]/u.test(Object.values(said.tags).reduce((rest, name) => rest.replaceAll(name, ''), part)))
}

function unstyled(text: string): string {
  return text.replace(/[*_`~]|<\/?\w+>/g, '').replace(/^[>\s]+|^\s*[-+]\s+/gm, '').replace(/\s+/g, ' ').trim().toLowerCase()
}

function partsOf(text: string, said: Said): { readonly words: string; readonly afterCut: boolean }[] {
  return text.split('\n').filter(isQuoted).flatMap((line) => plain(line, said).toLowerCase().split(CUT).map((part, index) => ({ words: part.trim(), afterCut: index > 0 })))
}

export function isQuoted(line: string): boolean {
  return line.startsWith('>') && !/^>\s*(?:\[!|<cite>)/.test(line)
}

export function holdsWordsOf(line: string, said: Said): boolean {
  const words = plain(line, said)
  return words !== '' && leftOut([words], said) !== undefined
}

function plain(text: string, said: Said): string {
  const named = Object.entries(said.tags).reduce((result, [tag, name]) => result.replaceAll(tag, name), text)
  return named.replace(/^[>\s]+/gm, '').replace(/\s+/g, ' ').trim()
}

function startedBySession(session: string, id: string): boolean {
  const state = json(['cmod', 'sessions', 'read', 'state', session, '--json']) as { metadata?: { parent?: string } } | undefined
  if (!state?.metadata?.parent) return false
  const turns = json(['cmod', 'sessions', 'read', 'turns', session, '--json']) as { prompt?: { id?: string } }[] | undefined
  return turns?.[0]?.prompt?.id === id
}

function json(command: string[]): unknown {
  const run = Bun.spawnSync(command)
  if (run.exitCode !== 0) return undefined
  try {
    return JSON.parse(run.stdout.toString())
  } catch {
    return undefined
  }
}
