import { defineRule } from '@cmodjs/rulebook'
import { shellOf } from '../../lib/shell.ts'

const killers = ['pkill', 'killall']

export default defineRule({
  description: "Don't run pkill or killall.",
  message: 'Signal only a literal pid your own command started: ps -o pid,ppid,args, check the parent, then kill <pid>.',
  files: ['@command'],
  create(context) {
    const { sourceCode } = context
    if (shellOf(context)?.commands.length === 0 && /\b(pkill|killall)\b/.test(sourceCode.text)) context.report({ node: sourceCode.ast })
    return {
      Command(command) {
        if (killers.includes(command.program)) context.report({ node: command })
      },
    }
  },
})
