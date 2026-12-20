import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'File a Board task only with its stage and owner labels.',
  message: 'A task with no stage sits outside every stage, and one with no owner has nobody to triage it.',
  fix: 'cmod board tasks create <channel> "<body>" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, create] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create') return
        const labels = command.args.flatMap((word, index, all) =>
          word === '--label' ? [all[index + 1] ?? ''] : word.startsWith('--label=') ? [word.slice('--label='.length)] : [],
        )
        if (!labels.some((label) => label.startsWith('stage=')) || !labels.some((label) => label.startsWith('owner='))) context.report({ node: command })
      },
    }
  },
})
