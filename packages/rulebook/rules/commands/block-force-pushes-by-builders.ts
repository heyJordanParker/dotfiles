import { defineRule } from '@cmodjs/rulebook'
import { pushesOwnThread } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'

const FORCE_FLAG = /^(?:--force(?:-with-lease(?:=.*)?)?|--mirror|-[a-zA-Z]*f[a-zA-Z]*)$/

export default defineRule({
  description: "Force push as a builder only your own thread's branch, checked out where you push.",
  message: "A force push can drop another builder's work. Force push only the branch named after your thread, with it checked out: git push --force-with-lease origin <thread id>. Push every other branch without force.",
  files: ['@command'],
  roles: ['builder'],
  create(context) {
    return {
      Command(command) {
        const push = command.program === 'git' ? command.args.indexOf('push') : -1
        if (push < 0) return
        const words = command.args.slice(push + 1)
        if (!words.some((word) => FORCE_FLAG.test(word) || /^\+./.test(word))) return
        if (!pushesOwnThread(absolutePath(command.folder, context.call?.cwd ?? context.root), command.args)) context.report({ node: command })
      },
    }
  },
})
