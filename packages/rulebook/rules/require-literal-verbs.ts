import { readFileSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite } from '../lib/board.ts'
import { findInProse, unquoted } from '../lib/prose.ts'

const LANDS = /\b(lands?|landed|landing(?! (?:pages?|surfaces?)\b))\b/i

const HEREDOC = /<<-?\s*(['"]?)(\w+)\1[^\n]*\n([\s\S]*?)\n\s*\2(?=\n|$)/g

const FILE = /\$\(cat\s+["']?([^\s"')<]+)["']?\s*\)/g

export default defineRule({
  description: "Don't say that code or work lands.",
  message: 'Jordan ordered plain, literal words. Say what happens to the code.',
  fix: 'Write pushed, merged, committed, or released, whichever happened.',
  files: ['@reply', '@command'],
  create(context) {
    const { sourceCode } = context
    if (context.filename !== '@command') {
      for (const start of findInProse(sourceCode, LANDS)) {
        if (!sourceCode.lines[start.line - 1]?.trimStart().startsWith('>')) context.report({ loc: { start } })
      }
      return {}
    }
    return {
      Command(command) {
        if (!isBoardWrite(command)) return
        const texts = command.args.flatMap((arg) => [arg, ...textsReadBy(arg, sourceCode.text)])
        if (texts.some((text) => LANDS.test(unquoted(text)))) context.report({ node: command })
      },
    }
  },
})

function textsReadBy(arg: string, command: string): string[] {
  const files = [...arg.matchAll(FILE)].map((match) => match[1] ?? '')
  if (files.length === 0) return []
  return [...[...command.matchAll(HEREDOC)].map((match) => match[3] ?? ''), ...files.map(read)]
}

function read(path: string): string {
  try {
    return readFileSync(path, 'utf8')
  } catch {
    return ''
  }
}
