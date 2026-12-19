import { defineRule } from '@cmodjs/rulebook'

const KEYS = new Set(['stage', 'owner', 'due', 'verdict', 'goal', 'status'])

const labels = (words: readonly string[], positional: boolean): string[] =>
  words.flatMap((word, index) => {
    if (word === '--label') return [words[index + 1] ?? '']
    if (word.startsWith('--label=')) return [word.slice('--label='.length)]
    const flag = words[index - 1] ?? ''
    return positional && /^[\w.-]+=/.test(word) && !flag.startsWith('--') ? [word] : []
  })

export default defineRule({
  description: "Label a thread only with /board's five labels or /goal's status, each with a value.",
  message: 'A thread carries stage, owner, due, verdict, and goal, and a goal thread status, each with a value. Any other label, or an empty one, is read by no flow.',
  fix: 'cmod board label <thread id> <stage|owner|due|verdict|goal>=<value>, or cmod board label <thread id> --unset <label>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        const set =
          verb === 'label' ? labels(command.args.slice(3), true) : verb === 'tasks' && sub === 'create' ? labels(command.args.slice(4), false) : []
        if (set.some((label) => !KEYS.has(label.split('=')[0] ?? '') || label.endsWith('='))) context.report({ node: command })
      },
    }
  },
})
