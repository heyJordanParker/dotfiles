import { defineRule } from '@cmodjs/rulebook'
import { isThreadId, projectChannel, SHARED_CHANNELS, withVariables } from '../../lib/board.ts'
import { absolutePath } from '../../lib/shell.ts'

export default defineRule({
  description: "File Board work only in your own project's channel or how-we-work.",
  message: "Another project's channel belongs to its Orchestrator, who triages and owns what is filed there.",
  fix: 'cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label priority=<urgent|high|medium|low> --for <its session id>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        const words = verb === 'post' ? command.args.slice(2) : verb === 'tasks' && sub === 'create' ? command.args.slice(3) : undefined
        const target = words?.find((word) => !word.startsWith('-'))
        if (target === undefined) return
        const channel = withVariables(target, context.sourceCode.text)
        if (isThreadId(channel) || SHARED_CHANNELS.has(channel)) return
        const own = projectChannel(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own !== undefined && own !== channel) context.report({ node: command })
      },
    }
  },
})
