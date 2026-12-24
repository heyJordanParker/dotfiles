import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'File a Board task only with its stage and its priority.',
  message: 'A task with no stage is triaged by nobody, and one with no priority hides from Jordan how important it is.',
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
        if (!['stage=', 'priority='].every((key) => labels.some((label) => label.startsWith(key)))) context.report({ node: command })
      },
    }
  },
})
