import { defineRule } from '@cmodjs/rulebook'

const THREAD_ID = /\bth_[0-9a-z]{8,}\b|\b[0-9a-f]{8}-[0-9a-z]{1,4}(?![-0-9a-z])|\b[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}-[0-9a-z]+\b/

export default defineRule({
  description: 'Move Board work in its thread, never by mail.',
  message: 'Mail about a Board thread skips the thread, so its Owner and followers never see the step.',
  fix: 'cmod board reply <thread id> "<the report, verdict, or question>", and @mention the session it is for.',
  files: ['@command', '@mail'],
  create(context) {
    const call = context.call
    if (call?.tool === 'SendMessage') {
      const text = Object.entries(call.input).filter(([key]) => key !== 'to').map(([, value]) => JSON.stringify(value)).join(' ')
      if (THREAD_ID.test(text)) context.report({ node: context.sourceCode.ast })
      return {}
    }
    return {
      Command(command) {
        const [sessions, send] = command.args
        if (command.program !== 'cmod' || sessions !== 'sessions' || send !== 'send') return
        const text = command.args.slice(2).filter((word, index, words) => !word.startsWith('-') && index > 0 && words[index - 1] !== '--reply-to')
        if (THREAD_ID.test(text.join(' '))) context.report({ node: command })
      },
    }
  },
})
