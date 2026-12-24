import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'File a Board task only with its stage label.',
  message: 'A task with no stage sits outside every stage, so nobody triages it.',
  fix: 'cmod board tasks create <channel> "<body>" --label stage=triage --label priority=<urgent|high|medium|low> --for $CLAUDE_CODE_SESSION_ID',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, create] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create' || command.args.includes('--help')) return
        const labels = command.args.flatMap((word, index, all) =>
          word === '--label' ? [all[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [],
        )
        if (!labels.some((label) => label.startsWith('stage='))) context.report({ node: command })
      },
    }
  },
})
