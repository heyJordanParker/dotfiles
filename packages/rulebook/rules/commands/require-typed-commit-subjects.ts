import { defineRule } from '@cmodjs/rulebook'
import { commitMessages } from '../../lib/commit.ts'

const SUBJECT = /^(feat|fix|chore|refactor|docs|test): [a-z0-9]/

export default defineRule({
  description: 'Start a commit message with <type>: <lowercase text>, under 72 characters.',
  message: 'Start the subject with one of the six types, feat, fix, chore, refactor, docs, or test, then a colon, a space, and lowercase text, all under 72 characters.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const isBad = commitMessages(command, context).some((message) => {
          const subject = message.split('\n')[0] ?? ''
          return !SUBJECT.test(subject) || subject.length >= 72
        })
        if (isBad) context.report({ node: command })
      },
    }
  },
})
