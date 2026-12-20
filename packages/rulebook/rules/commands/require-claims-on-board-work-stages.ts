import { defineRule } from '@cmodjs/rulebook'

const STARTED = new Set(['design', 'build', 'verify', 'release'])

const WORK = new Set(['stage=design', 'stage=build', 'stage=verify'])

const labels = (words: readonly string[]): string[] =>
  words.flatMap((word, index) =>
    word === '--label' ? [words[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [word],
  )

export default defineRule({
  description: 'Claim a thread only at a started stage, and in the command that moves it there.',
  message: 'A claim and a started stage go together. A work stage with no claim shows nobody working it, and a claim at triage, backlog, todo, or review shows work that never started.',
  fix: 'To work it: cmod board label <thread id> stage=build && cmod board tasks claim <thread id> --lease 1h. To close an ask: cmod board label <thread id> stage=release && cmod board tasks claim <thread id> && cmod board tasks complete <thread id> "<result>"',
  files: ['@command'],
  create(context) {
    const { ast } = context.sourceCode
    const commands = 'commands' in ast ? ast.commands : []
    const claimed = new Set(
      commands
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'tasks' && command.args[2] === 'claim')
        .map((command) => command.args[3]),
    )
    const started = new Set(
      commands
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'label')
        .filter((command) => labels(command.args.slice(3)).some((label) => label.startsWith('stage=') && STARTED.has(label.slice('stage='.length))))
        .map((command) => command.args[2]),
    )
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        if (verb === 'label' && labels(command.args.slice(2)).some((label) => WORK.has(label)) && !claimed.has(sub)) context.report({ node: command })
        if (verb === 'tasks' && sub === 'claim') {
          const id = command.args[3] ?? ''
          if (id !== '' && !id.startsWith('-') && !started.has(id) && !STARTED.has(stageOf(id))) context.report({ node: command })
        }
        if (verb === 'tasks' && sub === 'create' && labels(command.args.slice(3)).some((label) => WORK.has(label)) && !command.args.includes('--claim')) context.report({ node: command })
      },
    }
  },
})

function stageOf(id: string): string {
  const read = Bun.spawnSync(['cmod', 'board', 'read', id, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (read.exitCode !== 0) return 'release'
  try {
    return (JSON.parse(read.stdout.toString()) as { message?: { labels?: { stage?: string } } }).message?.labels?.stage ?? ''
  } catch {
    return 'release'
  }
}
