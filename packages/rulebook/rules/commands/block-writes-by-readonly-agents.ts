import { type Call, type Context, defineRule } from '@cmodjs/rulebook'
import { declaresNoWriteTool, isReadonly, startedDefinition } from '../../lib/session.ts'
import { isInTmp, readonlyRefusal, shellOf } from '../../lib/shell.ts'

const WRITE_TOOLS: ReadonlySet<string> = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'apply_patch'])

export default defineRule({
  description: "Don't change anything as an agent that declares readonly: true.",
  message: 'Your definition declares readonly: true, so you read, trace, and report. Write scratch files under /tmp, and read JSON with jq. The caller makes the change from your report, on both harnesses. If reading needs a command this refuses, name it in your report.',
  files: ['**', '@command'],
  async create(context) {
    const { call } = context
    const changes = call === undefined ? [] : changesOf(context, call)
    const definition = call === undefined || changes.length === 0 ? undefined : await startedDefinition(call)
    if (call === undefined || definition === undefined) return {}
    if (isReadonly(definition) || (WRITE_TOOLS.has(call.tool) && declaresNoWriteTool(definition))) for (const node of changes) context.report({ node })
    return {}
  },
})

function changesOf(context: Context, call: Call) {
  const { ast } = context.sourceCode
  if (WRITE_TOOLS.has(call.tool)) return [ast]
  const shell = context.filename === '@command' ? shellOf(context) : undefined
  if (shell === undefined) return []
  return shell.writes.some((path) => !isInTmp(path)) ? [ast] : shell.commands.filter((command) => readonlyRefusal(command) !== '')
}
