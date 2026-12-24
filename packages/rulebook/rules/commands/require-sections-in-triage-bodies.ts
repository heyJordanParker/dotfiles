import { defineRule } from '@cmodjs/rulebook'
import { postedArgs } from '../../lib/board.ts'

const SELF = new Set(['$CLAUDE_CODE_SESSION_ID', '${CLAUDE_CODE_SESSION_ID}'])

const LINES = ['Source:', 'Problem:', 'Module:', 'Capability:', 'User:', 'Done when:']

export default defineRule({
  description: 'File a thread at triage only with its Source, Problem, Module, Capability, User, and Done when lines.',
  message: 'Triage places the work in its Module, then its Capability, then its User. A body without those lines starts work nobody can place or check.',
  fix: 'cmod board tasks create <channel> "<Problem>\\n\\nSource: ...\\nProblem: ...\\nModule: ...\\nCapability: ...\\nUser: ...\\nDone when: ..." --label stage=triage --label priority=<urgent|high|medium|low> --for $CLAUDE_CODE_SESSION_ID',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, create, , body] = postedArgs(command, context.sourceCode.text)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create') return
        const assignee = command.args.flatMap((word, index, all) => (word === '--for' ? [all[index + 1] ?? ''] : word.startsWith('--for=') ? [word.slice('--for='.length)] : [])).at(0)
        if (assignee !== undefined && !SELF.has(assignee) && assignee !== context.call?.session) return
        if (!command.args.some((word, index, all) => word === 'stage=triage' && all[index - 1] === '--label') && !command.args.includes('--label=stage=triage')) return
        if (LINES.some((line) => !new RegExp(`^\\W*${line}`, 'm').test(body ?? ''))) context.report({ node: command })
      },
    }
  },
})
