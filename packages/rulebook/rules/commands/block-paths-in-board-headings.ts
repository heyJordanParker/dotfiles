import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite, postedArgs } from '../../lib/board.ts'

const PATH_IN_HEADING = /^#{1,6} .*`[^`\n]*\/[^`\n]*`/m

export default defineRule({
  description: 'Name a system or a Problem in a Board heading, never a file path.',
  message: 'Jordan reads the headings first, and a path tells him neither which system changes nor what its folders have to do with each other.',
  fix: "Name the system by what it does, as in ## PHP#'s dependency injection, and say under it what each folder does in that system",
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (isBoardWrite(command) && postedArgs(command, context.sourceCode.text).some((text) => PATH_IN_HEADING.test(text.replace(/```[\s\S]*?```/g, '')))) context.report({ node: command })
      },
    }
  },
})
