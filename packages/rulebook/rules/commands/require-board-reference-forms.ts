import { defineRule } from '@cmodjs/rulebook'
import { postedArgs, readOf } from '../../lib/board.ts'

const BOARD_WRITES: readonly (readonly string[])[] = [['post'], ['reply'], ['edit'], ['schedule'], ['tasks', 'create'], ['tasks', 'block'], ['tasks', 'complete']]

const TIME_TOKEN = /[#@]time:(\S*?)(?=[.,;:!?)\]]?(?:\s|$))/g

const DRAWN_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?Z$/

const THREAD = /(?<![#@\w+\-/])th_[0-9a-z]{12}(?:-[0-9a-z]+)?\b/

const DEVICE_ID = /(?<![#@\w+\-/])([0-9a-f]{8}-(?:[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-)?[0-9a-z]{1,4})\b(?!-)/g

const RAW_TIME = /\b\d{4}-\d{2}-\d{2}\b|\b\d{2}:\d{2}(?::\d{2})?Z\b/

// A commit or a session's short id, a session's full id, and an agent's id. A CI run is digits alone, and a word such as "defaced" is letters alone.
const RAW_ID = /(?<![\w#@/.-])(?:[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}|(?=[0-9a-f]*[0-9])(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}|(?:person\+)?ag_[0-9a-z]{12})(?![\w-]|\.\w)/

// A cmod command the shell runs inside the text, such as the one that copies a Proposal from its first post. What it prints passed this rule when it was posted.
const CMOD_OUTPUT = /\$\(cmod (?:[^()]|\([^()]*\))*\)/g

const ID_ALONE = new RegExp('`(' + RAW_ID.source + ')`', 'g')

const known = new Map<string, boolean>()

export default defineRule({
  description: "Write a Board reference, a time, a commit, or a session only in the form a person reads.",
  message: 'A bare id or a raw date reaches Jordan as text that tells him nothing. Name a commit by what it changed, as a link, and a session by its title. Write @<thread or message id>, and @time:<YYYY-MM-DDTHH:MMZ> for a time. The form has no day-only date, so write the moment you mean to the minute.',
  fix: 'f9d522b -> [<what the commit changed>](<the link gh browse <commit> -n prints>), a session id -> its title, or @[person+<session id>] to call it, th_x -> @th_x, 6649fe37-h4y -> @6649fe37-h4y, 2026-12-20 03:30 UTC -> @time:2026-12-20T03:30Z',
  files: ['@command', '@reply'],
  async create(context) {
    if (context.filename === '@reply') {
      if (await breaksForm(context.sourceCode.lines.join('\n'))) context.report({ node: context.sourceCode.ast })
      return {}
    }
    return {
      async Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board') return
        if (!BOARD_WRITES.some((words) => words.every((word, index) => command.args[index + 1] === word))) return
        const texts = postedArgs(command, context.sourceCode.text).slice(2).filter((arg, index, all) => !arg.startsWith('-') && !(all[index - 1] ?? '').startsWith('--'))
        for (const text of texts) if (text.includes(' ') && (await breaksForm(text))) return context.report({ node: command })
      },
    }
  },
})

async function breaksForm(raw: string): Promise<boolean> {
  const text = prose(raw)
  let drawnRemoved = text
  for (const [token, value = ''] of text.matchAll(TIME_TOKEN)) {
    if (!isDrawnTime(value)) return true
    drawnRemoved = drawnRemoved.replace(token, '')
  }
  const withoutForms = drawnRemoved.replace(/@?\[person[^\]]*\]|\]\([^)]*\)/g, ' ')
  if (RAW_ID.test(withoutForms.replace(DEVICE_ID, ' ')) || RAW_TIME.test(drawnRemoved) || THREAD.test(drawnRemoved)) return true
  for (const [, id = ''] of drawnRemoved.matchAll(DEVICE_ID)) if (await isBoardId(id)) return true
  return false
}

function isDrawnTime(value: string): boolean {
  if (!DRAWN_TIME.test(value)) return false
  const parsed = new Date(value.length === 17 ? value.replace('Z', ':00Z') : value)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 16) === value.slice(0, 16)
}

async function isBoardId(id: string): Promise<boolean> {
  const cached = known.get(id)
  if (cached !== undefined) return cached
  const found = (await readOf(id)) !== undefined
  known.set(id, found)
  return found
}

function prose(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(CMOD_OUTPUT, '')
    .replace(ID_ALONE, '$1')
    .replace(/`[^`\n]*`/g, '')
    .replace(/<cite>[\s\S]*?<\/cite>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('>'))
    .join('\n')
}
