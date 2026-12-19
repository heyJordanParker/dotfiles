import { defineRule } from '@cmodjs/rulebook'

const SELF = new Set(['$CLAUDE_CODE_SESSION_ID', '${CLAUDE_CODE_SESSION_ID}'])

export default defineRule({
  description: 'Own every Board task you file, except as the project manager in how-we-work.',
  message: 'A task you file is yours. The session that builds it gets it with --for, and the owner stays on you.',
  fix: 'cmod board tasks create <your channel> "<what you need, and its source>" --label owner=$CLAUDE_CODE_SESSION_ID --for <its session id>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, create, channel] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || create !== 'create') return
        if (channel === 'how-we-work' && context.call?.agentType === 'project-manager') return
        const session = context.call?.session
        if (!session) return
        const owners = command.args.flatMap((word, index, words) => {
          const label = word === '--label' ? (words[index + 1] ?? '') : word.startsWith('--label=') ? word.slice('--label='.length) : ''
          return label.startsWith('owner=') ? [label.slice('owner='.length)] : []
        })
        if (owners.some((owner) => owner !== session && !SELF.has(owner))) context.report({ node: command })
      },
    }
  },
})
