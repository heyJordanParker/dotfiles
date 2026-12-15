import { defineRule, type SgNode } from '@cmodjs/rulebook'

const MAX_COLUMNS = 100

export default defineRule({
  description: "Keep each line in a reply's code block at most 100 columns.",
  message: 'A line in this code block is over 100 columns, and the terminal wraps it and breaks the drawing. Shorten the row, or move its note to its own row.',
  files: ['@reply'],
  create(context) {
    const { lines } = context.sourceCode
    return {
      fenced_code_block(block: SgNode) {
        const content = block.children().find((child) => child.kind() === 'code_fence_content')
        if (content === undefined) return
        const { start, end } = content.range()
        const last = end.column === 0 ? end.line : end.line + 1
        if (lines.slice(start.line, last).some((line) => [...line].length > MAX_COLUMNS)) context.report({ loc: { start: { line: block.range().start.line + 1, column: 0 } } })
      },
    }
  },
})
