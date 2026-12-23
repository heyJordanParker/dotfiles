import { defineRule } from '@cmodjs/rulebook'
import { allowsSsh, startedDefinition } from '../../lib/session.ts'
import { REMOTE, shellOf } from '../../lib/shell.ts'

export default defineRule({
  description: "Don't reach another machine as an agent that does not declare ssh: enabled.",
  message: 'Your definition does not declare ssh: enabled. Report what you need from that machine, and the caller runs it.',
  files: ['@command'],
  async create(context) {
    const { call } = context
    const connections = shellOf(context)?.commands.filter(({ program }) => REMOTE.has(program)) ?? []
    if (call === undefined || connections.length === 0) return {}
    const definition = await startedDefinition(call)
    if (!definition || allowsSsh(definition)) return {}
    for (const node of connections) context.report({ node })
    return {}
  },
})
