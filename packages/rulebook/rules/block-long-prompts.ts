import { basename } from 'node:path'
import { defineRule } from '@cmodjs/rulebook'

const LIMIT = 10_000
const INSTRUCTIONS_LIMIT = 9_500

export default defineRule({
  description: "Keep a Prompt under 10,000 characters, and an Agent's INSTRUCTIONS.md under 9,500, so each survives compaction and renders whole in hooks.",
  create(context) {
    const limit = basename(context.filename) === 'INSTRUCTIONS.md' ? INSTRUCTIONS_LIMIT : LIMIT
    const { length } = context.sourceCode.text
    if (length >= limit && length > (context.previous?.text.length ?? 0)) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
