import { defineRule } from '@cmodjs/rulebook'
import { readThread } from '../../lib/board.ts'

const UNSTARTED = new Set(['triage', 'backlog'])

const labelValue = (words: readonly string[], key: string): string | undefined =>
  words
    .flatMap((word, index) => (word === '--label' ? [words[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [word]))
    .find((word) => word.startsWith(`${key}=`))
    ?.slice(key.length + 1)

export default defineRule({
  description: 'Set a due only on a thread you claim, never at triage or backlog.',
  message: "A due is when the whole thread ships, set when its Owner claims it, as /board says. Work waiting at triage or backlog has no ship time yet.",
  fix: 'cmod board label <thread id> stage=build due=<YYYY-MM-DDTHH:MMZ> && cmod board tasks claim <thread id>, or cmod board label <thread id> --unset due',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        if (command.program !== 'cmod') return
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, verb, sub] = words
        if (board !== 'board') return
        if (verb === 'tasks' && sub === 'create') {
          if (labelValue(words.slice(3), 'due')) context.report({ node: command })
          return
        }
        if (verb !== 'label' || !sub || !labelValue(words.slice(3), 'due')) return
        const stage = labelValue(words.slice(3), 'stage') ?? (await readThread(sub, named))?.labels?.stage
        if (stage !== undefined && UNSTARTED.has(stage)) context.report({ node: command })
      },
    }
  },
})
