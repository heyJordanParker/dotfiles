import { readFileSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'
import { absolutePath } from '../../lib/shell.ts'

const CITE = /<cite>\s*Jordan\b([^<]*)<\/cite>/g

const SOURCE = /^,\s*\d\d-\d\d(?:,\s*([0-9a-f-]{36})\/([0-9a-f-]{36}))?\s*$/

const BOARD_WRITES: readonly (readonly string[])[] = [['post'], ['reply'], ['schedule'], ['tasks', 'create'], ['tasks', 'block'], ['tasks', 'complete']]

type Message = { id?: string; type?: string; text?: string; from?: { type?: string } }

export default defineRule({
  description: "Quote Jordan on the Board only with words he typed, posted in the turn he typed them.",
  message: 'Quote Jordan only with words he typed in this turn, cited as <cite>Jordan, MM-DD</cite>. Quote anyone else by their own name.',
  fix: 'Post his words to the thread in the turn he types them. Words from an earlier session take <cite>Jordan, MM-DD, <session id>/<message id></cite>.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board') return
        if (!BOARD_WRITES.some((words) => words.every((word, index) => command.args[index + 1] === word))) return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const session = context.call?.session ?? ''
        if (textOf(command.args, folder).some((block) => !checks(block, session))) context.report({ node: command })
      },
    }
  },
})

function textOf(args: readonly string[], folder: string): string[] {
  const texts: string[] = []
  for (let index = 0; index < args.length; index++) {
    const arg = args[index] ?? ''
    if (arg === '--file' || arg.startsWith('--file=')) {
      const path = arg === '--file' ? args[++index] ?? '' : arg.slice('--file='.length)
      if (path !== '' && path !== '-') texts.push(read(absolutePath(path, folder)))
    } else if (!arg.startsWith('--')) texts.push(arg)
  }
  return texts
}

function read(path: string): string {
  try {
    return readFileSync(path, 'utf8')
  } catch {
    return ''
  }
}

function checks(text: string, session: string): boolean {
  const lines = text.split('\n')
  for (let index = 0; index < lines.length; index++) {
    for (const match of (lines[index] ?? '').matchAll(CITE)) {
      const source = SOURCE.exec(match[1] ?? '')
      if (source === null) return false
      const quote = quotedAbove(lines, index)
      const said = source[1] === undefined ? saidThisTurn(session) : saidIn(source[1], source[2] ?? '')
      if (!quote.every((line) => line.split(/\s*\.\.\.\s*/).every((part) => said.includes(squash(part))))) return false
    }
  }
  return true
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

function saidThisTurn(session: string): string {
  const [last] = (json(['cmod', 'sessions', 'read', 'turns', session, '--last', '1', '--json']) as { prompt?: { id?: string } }[] | undefined) ?? []
  const turn = last?.prompt?.id
  if (session === '' || turn === undefined || startedBySession(session, turn)) return ''
  const messages = json(['cmod', 'sessions', 'read', 'messages', session, '--turn', turn, '--json']) as Message[] | undefined
  return squash((messages ?? []).filter((each) => each.type === 'prompt' && each.from?.type === 'person').map((each) => each.text ?? '').join(' '))
}

function saidIn(session: string, id: string): string {
  const messages = json(['cmod', 'sessions', 'read', 'messages', session, '--json', '--around', id, '-C', '1']) as Message[] | undefined
  const message = messages?.find((each) => each.id === id)
  if (message?.from?.type !== 'person' || startedBySession(session, id)) return ''
  return squash(message.text ?? '')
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

function squash(text: string): string {
  return text.replace(/\s+/g, ' ').trim().toLowerCase()
}
