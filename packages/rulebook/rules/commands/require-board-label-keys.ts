import { defineRule } from '@cmodjs/rulebook'

const KEYS = new Set(['stage', 'priority', 'due', 'verdict', 'release', 'goal', 'status'])
const LEVELS = new Set(['urgent', 'high', 'medium', 'low'])

const isRead = (label: string): boolean => {
  const [key = '', value = ''] = label.split('=')
  return KEYS.has(key) && value !== '' && (key !== 'priority' || LEVELS.has(value))
}

const labels = (words: readonly string[], positional: boolean): string[] =>
  words.flatMap((word, index) => {
    if (word === '--label') return [words[index + 1] ?? '']
    if (word.startsWith('--label=')) return [word.slice('--label='.length)]
    const flag = words[index - 1] ?? ''
    return positional && /^[\w.-]+=/.test(word) && !flag.startsWith('--') ? [word] : []
  })

export default defineRule({
  description: "Label a thread only with /board's six labels or /goal's status, each with a value.",
  message: 'A thread carries stage, priority, due, verdict, goal, and the release it goes out in, and a goal thread status, each with a value. A priority is urgent, high, medium, or low, as /triage says. Any other label, or an empty one, is read by no flow. A thread\'s Owner is its assignee, never a label.',
  fix: 'cmod board label <thread id> <stage|priority|due|verdict|goal>=<value> or release=<version>, --for <the Owner\'s session id> on a new task, cmod board tasks assign <thread id> <the Owner\'s session id> on another, or cmod board label <thread id> --unset <label>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        const set =
          verb === 'label' ? labels(command.args.slice(3), true) : verb === 'tasks' && sub === 'create' ? labels(command.args.slice(4), false) : []
        if (!set.every(isRead)) context.report({ node: command })
      },
    }
  },
})
