import { defineRule } from '@cmodjs/rulebook'

const FORCE_FLAG = /^(?:--force(?:-with-lease(?:=.*)?)?|--mirror|-[a-zA-Z]*f[a-zA-Z]*)$/

export default defineRule({
  description: "Don't force push as a builder.",
  message: "A force push can drop another builder's work. Pull with --rebase and push without force. When the branch on GitHub holds an older version of your own commits, push yours under a new branch name, or ask your orchestrator in the thread.",
  files: ['@command'],
  roles: ['builder'],
  create(context) {
    return {
      Command(command) {
        const push = command.program === 'git' ? command.args.indexOf('push') : -1
        if (push < 0) return
        const words = command.args.slice(push + 1)
        if (words.some((word) => FORCE_FLAG.test(word) || /^\+./.test(word))) context.report({ node: command })
      },
    }
  },
})
