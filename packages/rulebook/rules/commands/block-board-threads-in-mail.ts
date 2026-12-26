import { defineRule } from '@cmodjs/rulebook'
import { withoutReferences } from '../../lib/references.ts'

const THREAD_ID = /(?<![#@\w])th_[0-9a-z]{8,}\b|(?<![#@\w-])[0-9a-f]{8}-[0-9a-z]{1,4}(?![-0-9a-z])|(?<![#@\w-])[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}-[0-9a-z]+\b/

export default defineRule({
  description: 'Move Board work in its thread, and name a thread in mail only by its tag.',
  message: 'A bare id in mail draws as text, and a step sent by mail skips the thread, so its Owner and followers never see it.',
  fix: 'Name the thread as @<thread id> in the message, and post the step itself with cmod board reply <the id of the post it is about> "<text>", @mentioning the session it is for.',
  files: ['@command', '@mail'],
  create(context) {
    const call = context.call
    if (call?.tool === 'SendMessage') {
      const text = Object.entries(call.input).filter(([key]) => key !== 'to').map(([, value]) => JSON.stringify(value)).join(' ')
      if (THREAD_ID.test(withoutReferences(text))) context.report({ node: context.sourceCode.ast })
      return {}
    }
    return {
      Command(command) {
        const [sessions, send] = command.args
        if (command.program !== 'cmod' || sessions !== 'sessions' || send !== 'send') return
        const text = command.args.slice(2).filter((word, index, words) => !word.startsWith('-') && index > 0 && words[index - 1] !== '--reply-to')
        if (THREAD_ID.test(withoutReferences(text.join(' ')))) context.report({ node: command })
      },
    }
  },
})
