import { defineRule } from '@cmodjs/rulebook'

const labelOf = (args: readonly string[], key: string) => {
  for (let i = 0; i < args.length; i++) {
    const word = args[i] === '--label' ? args[i + 1] : args[i]?.startsWith('--label=') ? args[i]?.slice('--label='.length) : undefined
    if (word?.startsWith(`${key}=`)) return word.slice(key.length + 1)
  }
}

export default defineRule({
  description: "Wake only a thread's Owner when you file it.",
  message: "A wake on another session turns your ask into its prompt, so it builds with no thread of its own. Ask with --for <its session id> and no wake.",
  fix: 'cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID --for <its session id>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        const files = board === 'board' && (verb === 'post' || (verb === 'tasks' && sub === 'create'))
        if (command.program !== 'cmod' || !files) return
        const owner = labelOf(command.args, 'owner')
        const wake = labelOf(command.args, 'wake')
        if (owner && wake && wake !== owner) context.report({ node: command })
      },
    }
  },
})
