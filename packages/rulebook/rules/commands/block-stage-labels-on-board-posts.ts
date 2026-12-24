import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'File a request as a Board task, never as a post with a stage label.',
  message: 'A post with a stage label is no task, so cmod board tasks list and the flow numbers never see it.',
  fix: 'cmod board tasks create <channel> "<body>" --label stage=triage --label priority=<urgent|high|medium|low> --for $CLAUDE_CODE_SESSION_ID',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board' || command.args[1] !== 'post') return
        if (command.args.some((word) => word.replace(/^--label=/, '').startsWith('stage='))) context.report({ node: command })
      },
    }
  },
})
