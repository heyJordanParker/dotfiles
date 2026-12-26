import { defineRule } from '@cmodjs/rulebook'
import { boardReader, directAgent, isThreadId, projectChannel, SHARED_CHANNELS, withVariables } from '../../lib/board.ts'
import { absolutePath } from '../../lib/shell.ts'

const FILE_IT = 'cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label priority=<urgent|high|medium|low> --for <its session id>'
const ANSWER_UNDER = 'When Jordan tagged you there, answer under his message with cmod board reply <its id> "<text>".'

export default defineRule({
  description: "File Board work only in your own project's channel or how-we-work, and post in a direct message only as its agent.",
  message: "Another project's channel belongs to its Orchestrator, who triages and owns what is filed there. A direct message holds only its two members, and its tasks are the messages Jordan wrote there.",
  fix: '{{ next }}',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        const words = verb === 'post' ? command.args.slice(2) : verb === 'tasks' && sub === 'create' ? command.args.slice(3) : undefined
        const target = words?.find((word) => !word.startsWith('-'))
        if (target === undefined) return
        const channel = withVariables(target, context.sourceCode.text)
        if (isThreadId(channel) || SHARED_CHANNELS.has(channel)) return
        const agent = verb === 'post' ? directAgent(channel) : undefined
        if (agent !== undefined) {
          const reader = context.call?.session ? await boardReader(context.call.session) : undefined
          if (reader !== undefined && reader !== `person+${agent}`) context.report({ node: command, data: { next: ANSWER_UNDER } })
          return
        }
        const own = projectChannel(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own !== undefined && own !== channel) context.report({ node: command, data: { next: FILE_IT } })
      },
    }
  },
})
