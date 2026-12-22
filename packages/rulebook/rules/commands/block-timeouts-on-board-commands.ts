import { defineRule } from '@cmodjs/rulebook'

const TIMEOUTS = new Set(['timeout', 'gtimeout'])

export default defineRule({
  description: "Don't wrap a Board command in timeout.",
  message: 'A Board command returns on its own, and a timeout cuts off a post that may still be saved.',
  fix: 'Run the cmod board command bare.',
  files: ['@command'],
  create(context) {
    const { commands } = context.sourceCode.ast
    return {
      Command(command) {
        const { program, args, runner } = command
        const wrapped = program === 'cmod' && args[0] === 'board' && runner !== undefined
        if (wrapped && TIMEOUTS.has(commands[runner]?.program ?? '')) context.report({ node: command })
        const board = args.indexOf('cmod')
        if (TIMEOUTS.has(program) && board !== -1 && args[board + 1] === 'board') context.report({ node: command })
      },
    }
  },
})
