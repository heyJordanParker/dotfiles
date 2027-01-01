import { defineRule } from '@cmodjs/rulebook'
import { designProblem } from '../lib/designs.ts'

const TEMPLATE = "Follow the Template in ~/.claude/rules/design-quality.md, in its order. List every line of each Module's Capabilities.md and Public API, with the changes marked."

export default defineRule({
  description: "Write a design with every section design-quality.md's Template gives, every Capability and call of each Module it changes, a clean human-readable slug, no raw IDs, and no transient shaping files or links.",
  message: '{{ problem }}',
  fix: TEMPLATE,
  files: ['**/docs/designs/*/design.md', '**/docs/designs/*/shaping.md', '**/docs/designs/*/frame.md'],
  create(context) {
    const problem = designProblem(context.sourceCode.text, context.filename)
    if (problem !== undefined) context.report({ node: context.sourceCode.ast, data: { problem } })
    return {}
  },
})
