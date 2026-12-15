import { defineRule } from '@cmodjs/rulebook'
import { commitMessages } from '../../lib/commit.ts'

const ATTRIBUTION = /^(co-authored-by: claude|claude-session:)/im

export default defineRule({
  description: "Don't credit Claude in a commit message.",
  message: 'Delete the Co-Authored-By: Claude line and the Claude-Session: trailer. The message names the change, not the Agent that made it.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (commitMessages(command, context).some((message) => ATTRIBUTION.test(message))) context.report({ node: command })
      },
    }
  },
})
