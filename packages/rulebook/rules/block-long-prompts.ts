import { defineRule } from '@cmodjs/rulebook'
import { withoutCopiedLists } from '../lib/designs.ts'

const LIMIT = 10_000

export default defineRule({
  description: "Keep a Prompt under 10,000 characters, so it survives compaction.",
  fix: 'Reword and restructure the Prompt around its meanings, with every sentence whole, and move a Process only some runs reach into a Reference. Never cut single words until this passes. /cc holds the rest.',
  create(context) {
    // A design has to list every Capability and call of its Modules, so only what its author writes counts.
    const lengthOf = (text: string): number => (context.filename.endsWith('/design.md') ? withoutCopiedLists(text) : text).length
    const length = lengthOf(context.sourceCode.text)
    if (length >= LIMIT && length > lengthOf(context.previous?.text ?? '')) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
