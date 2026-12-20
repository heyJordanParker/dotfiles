import { defineRule } from '@cmodjs/rulebook'

const LINES = ['Source:', 'Problem:', 'Module:', 'Capability:', 'User:', 'Done when:']

export default defineRule({
  description: 'File a thread at triage only with its Source, Problem, Module, Capability, User, and Done when lines.',
  message: 'Triage places the work in its Module, then its Capability, then its User. A body without those lines starts work nobody can place or check.',
  fix: 'cmod board tasks create <channel> "<Problem>\\n\\nSource: ...\\nProblem: ...\\nModule: ...\\nCapability: ...\\nUser: ...\\nDone when: ..." --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, create, , body] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create') return
        if (command.args.includes('--for') || command.args.some((word) => word.startsWith('--for='))) return
        if (!command.args.some((word, index, all) => word === 'stage=triage' && all[index - 1] === '--label') && !command.args.includes('--label=stage=triage')) return
        if (LINES.some((line) => !new RegExp(`^\\W*${line}`, 'm').test(body ?? ''))) context.report({ node: command })
      },
    }
  },
})
