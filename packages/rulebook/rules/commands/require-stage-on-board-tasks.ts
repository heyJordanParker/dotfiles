import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, isThreadId, readThread, withVariables } from '../../lib/board.ts'
import { shellOf } from '../../lib/shell.ts'

const KEYS = ['stage', 'priority']
const LEVELS = 'priority=<urgent|high|medium|low>'

export default defineRule({
  description: 'File a Board task only with its stage and its priority.',
  message: 'A task with no stage is triaged by nobody, and one with no priority hides from Jordan how important it is.',
  fix: '{{ fix }}',
  files: ['@command'],
  create(context) {
    const line = context.sourceCode.text
    return {
      async Command(command) {
        const [board, tasks, create, first = ''] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create' || command.args.includes('--help')) return
        const target = withVariables(first, line)
        // The Board refuses labels on a command that makes a task of a thread, so they are on the thread already.
        if (isThreadId(target)) {
          const set = (shellOf(context)?.commands ?? [])
            .filter(({ program, args }) => program === 'cmod' && args[0] === 'board' && args[1] === 'label' && bare(withVariables(args[2] ?? '', line)) === bare(target))
            .flatMap(({ args }) => args.slice(3))
          if (hasKeys(set)) return
          const thread = await readThread(target, boardNamed(line))
          if (thread === undefined || hasKeys([...set, ...Object.entries(thread.labels ?? {}).map(([key, value]) => `${key}=${value}`)])) return
          context.report({ node: command, data: { fix: `cmod board label ${bare(target)} stage=triage ${LEVELS} && cmod board tasks create ${bare(target)} --for $CLAUDE_CODE_SESSION_ID` } })
          return
        }
        const labels = command.args.flatMap((word, index, all) =>
          word === '--label' ? [all[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [],
        )
        if (!hasKeys(labels)) context.report({ node: command, data: { fix: `cmod board tasks create <channel> "<body>" --label stage=triage --label ${LEVELS} --for $CLAUDE_CODE_SESSION_ID` } })
      },
    }
  },
})

function hasKeys(labels: readonly string[]): boolean {
  return KEYS.every((key) => labels.some((label) => label.startsWith(`${key}=`)))
}

function bare(thread: string): string {
  return thread.replace(/^#/, '')
}
