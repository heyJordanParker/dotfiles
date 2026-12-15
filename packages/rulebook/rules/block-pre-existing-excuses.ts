import { defineRule } from '@cmodjs/rulebook'
import { findInProse } from '../lib/prose.ts'

const EXCUSES =
  /\b((was|were) broken before|broken before my change|already (failing|broken)|(pre-?)?existing failures?|(is|was) pre-?existing|unrelated to (my|this|the) (changes?|edits?)|unrelated failures?)\b/i

export default defineRule({
  description: "Don't excuse a failure as pre-existing in a reply.",
  message: 'Fix the failure, or report the Task unfinished with the command and its red output.',
  files: ['@reply', '@inbox/**'],
  create(context) {
    for (const start of findInProse(context.sourceCode, EXCUSES)) context.report({ loc: { start } })
    return {}
  },
})
