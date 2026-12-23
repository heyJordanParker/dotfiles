import { readFileSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardNamed, isBoardWrite } from '../../lib/board.ts'
import { leftOut, postsOfJordan, quotesOfJordan, saidIn, saidThisTurn } from '../../lib/said.ts'
import type { Quote, Said } from '../../lib/said.ts'
import { absolutePath } from '../../lib/shell.ts'

export default defineRule({
  description: 'Quote Jordan on the Board only with words he typed, and mark each part a quote leaves out.',
  message: '{{ lack }}',
  fix: "Copy his words unchanged, with ... where you leave some out, cited as <cite>Jordan, MM-DD</cite> for this turn or this thread, <cite>Jordan, MM-DD, #<his post's id></cite> for another thread, or <cite>Jordan, MM-DD, <session id>/<message id></cite> for a session. Write a tag of his as the name he sees, such as @jarvis. Quote anyone else by their own name.",
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (!isBoardWrite(command)) return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const texts = textOf(command.args, folder)
        if (!texts.some((text) => quotesOfJordan(text).length > 0)) return
        const board = boardNamed(context.sourceCode.text)
        const [, verb = '', target = ''] = command.args
        const before = verb === 'edit' ? textBefore(target, board) : ''
        const writesTo = ['reply', 'edit'].includes(verb) ? target : verb === 'tasks' && command.args[2] !== 'create' ? command.args[3] : undefined
        let near: readonly Said[] | undefined
        const saidNear = () => (near ??= [...saidThisTurn(context.call?.session ?? ''), ...(writesTo === undefined ? [] : postsOfJordan(threadOf(writesTo), board))])
        const triages = verb === 'tasks' && command.args[2] === 'create' && command.args.some((arg) => arg.endsWith('stage=triage'))
        for (const text of texts) {
          for (const quote of quotesOfJordan(text)) {
            if (before.includes(quote.raw)) continue
            const lack = lackOf(quote, saidNear, board, triages && isInSource(text, quote))
            if (lack !== undefined) return context.report({ node: command, data: { lack } })
          }
        }
      },
    }
  },
})

function lackOf(quote: Quote, saidNear: () => readonly Said[], board: readonly string[], whole: boolean): string | undefined {
  const { session, message, post } = quote.source ?? {}
  const said = quote.source === undefined ? [] : post ? postsOfJordan(post, board).filter(({ id }) => id === post) : session ? saidIn(session, message ?? '') : saidNear()
  const cuts = said.map((each) => leftOut(quote.lines, each)).filter((each) => each !== undefined)
  const [first] = cuts
  if (first === undefined) return 'Jordan did not type these words where the quote says, or it leaves some out in between with no "..." there.'
  if (!whole || cuts.some(({ before, after }) => before === '' && after === '')) return undefined
  return `The Source leaves out a part of his message: "${[first.before, first.after].filter(Boolean).join(' ... ')}". Add it, or put "..." in its place and name the thread that does it.`
}

function isInSource(text: string, quote: Quote): boolean {
  const source = /^Source:[\s\S]*?(?=^(?:Problem|Module|Capability|User|Why|Constraints|Done when):)/m.exec(text)?.[0] ?? ''
  return source.replace(/^>[ \t]*/gm, '>').includes(quote.raw)
}

function textBefore(id: string, board: readonly string[]): string {
  const post = id.replace(/^#/, '')
  const read = boardJson([...board, 'read', post, '--json'])
  const posts: readonly { id?: string; text?: string }[] = read ? [read.message, ...(read.replies ?? [])] : []
  return (posts.find((each) => each?.id === post)?.text ?? '').replace(/^>[ \t]*/gm, '>')
}

function threadOf(id: string): string {
  return id.replace(/^#/, '').split('-')[0] as string
}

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
