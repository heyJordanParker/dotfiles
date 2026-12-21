import { defineRule } from '@cmodjs/rulebook'

const WAITS = [['sessions', 'wait'], ['board', 'wait']]

export default defineRule({
  description: "Don't wait on a session or the Board with a command or a Monitor.",
  message: 'A wait holds the turn while the answer can take hours. End the turn, and the post that @mentions you resumes you.',
  fix: 'End the turn. Follow the thread with cmod board inbox follow <thread id> if no post will @mention you.',
  files: ['@command', '@monitor'],
  create(context) {
    const call = context.call
    if (call?.tool === 'Monitor' && /\bcmod\s+(board|sessions)\b/.test(String(call.input.command ?? ''))) context.report({ node: context.sourceCode.ast })
    return {
      Command(command) {
        const [group, verb] = command.args
        if (command.program === 'cmod' && WAITS.some(([g, v]) => g === group && v === verb)) context.report({ node: command })
      },
    }
  },
})
