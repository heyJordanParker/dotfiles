import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite, postedText } from '../../lib/board.ts'

const BOX_CHARACTER = /[\u2500-\u257f]/

export default defineRule({
  description: 'Draw on the Board with what the browser app draws, never with box characters.',
  message: 'Jordan reads the Board in the browser and on his phone, where a drawing made of characters breaks apart.',
  fix: 'Draw it as /show-me says for a Board post: an Architecture or a flow as a ```mermaid fence with a title, a tree as a nested list, a code or Prompt change as a ```diff fence with no box characters, and data as an artifact',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (isBoardWrite(command) && command.args.some((arg) => BOX_CHARACTER.test(own(postedText(arg, context.sourceCode.text))))) context.report({ node: command })
      },
    }
  },
})

// Somebody's quoted words stay as they wrote them, and a character named in a code span draws nothing.
function own(text: string): string {
  return text.replace(/^\s*>.*$/gm, '').replace(/(?<!`)`[^`\n]+`(?!`)/g, '')
}
