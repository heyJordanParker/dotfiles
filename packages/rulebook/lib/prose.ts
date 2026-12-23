import type { SgNode } from '@cmodjs/rulebook'

const CODE_BLOCKS = { rule: { any: [{ kind: 'fenced_code_block' }, { kind: 'indented_code_block' }] } }

export function codeLines(ast: SgNode): Set<number> {
  return new Set(ast.findAll(CODE_BLOCKS).flatMap(linesOf))
}

function linesOf(block: SgNode): readonly number[] {
  const { start, end } = block.range()
  const last = end.column === 0 ? end.line : end.line + 1
  return Array.from({ length: last - start.line }, (_, index) => start.line + 1 + index)
}

export function withoutCode(text: string): string {
  return text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '')
}

export function unquoted(text: string): string {
  return withoutCode(text)
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('>'))
    .join('\n')
}
