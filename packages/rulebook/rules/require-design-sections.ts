import { defineRule } from '@cmodjs/rulebook'
import { WITHOUT_ITS_SKILL } from '../lib/causes.ts'
import { designProblem } from '../lib/designs.ts'

const TEMPLATE = "Follow the Template in ~/.claude/rules/design-quality.md, in its order. List every line of each Module's Capabilities.md and Public API, with the changes marked."

export default defineRule({
  description: "Write a design with every section design-quality.md's Template gives, every Capability and call of each Module it changes, what /root-cause-analysis found, and no id of a Board thread, a session, or an agent.",
  message: '{{ problem }}',
  fix: '{{ next }}',
  files: ['**/docs/designs/*/design.md'],
  create(context) {
    const problem = designProblem(context.sourceCode.text, context.filename)
    if (problem !== undefined) context.report({ node: context.sourceCode.ast, data: { problem, next: problem === WITHOUT_ITS_SKILL.problem ? WITHOUT_ITS_SKILL.next : TEMPLATE } })
    return {}
  },
})
