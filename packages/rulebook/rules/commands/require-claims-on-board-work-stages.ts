import { defineRule } from '@cmodjs/rulebook'

const WORK = new Set(['stage=design', 'stage=build', 'stage=verify'])

const labels = (words: readonly string[]): string[] =>
  words.flatMap((word, index) =>
    word === '--label' ? [words[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [word],
  )

export default defineRule({
  description: 'Claim a thread in the command that moves its stage to design, build, or verify.',
  message: 'A thread at a work stage with no claim shows nobody working it, and nothing hands it back when its worker stops.',
  fix: 'cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h',
  files: ['@command'],
  create(context) {
    const { ast } = context.sourceCode
    const commands = 'commands' in ast ? ast.commands : []
    const claimed = new Set(
      commands
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'tasks' && command.args[2] === 'claim')
        .map((command) => command.args[3]),
    )
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        if (verb === 'label' && labels(command.args.slice(2)).some((label) => WORK.has(label)) && !claimed.has(sub)) context.report({ node: command })
        if (verb === 'tasks' && sub === 'create' && labels(command.args.slice(3)).some((label) => WORK.has(label)) && !command.args.includes('--claim')) context.report({ node: command })
      },
    }
  },
})
