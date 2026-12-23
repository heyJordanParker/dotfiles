import { defineRule } from '@cmodjs/rulebook'

const LIMIT = 10_000

export default defineRule({
  description: "Keep a Prompt under 10,000 characters, so it survives compaction.",
  fix: 'Reword and restructure the Prompt around its meanings, with every sentence whole, and move a Process only some runs reach into a Reference. Never cut single words until this passes. /cc holds the rest.',
  create(context) {
    const { length } = context.sourceCode.text
    if (length >= LIMIT && length > (context.previous?.text.length ?? 0)) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
