import { defineRule } from '@cmodjs/rulebook'

const POST = /\bth_[0-9a-z]{8,}(?:-[0-9a-z]+)?\b|\b[0-9a-f]{8}-[0-9a-z]{1,4}\b/

const REMINDER = /\bapprove\b|name what to change/i

export default defineRule({
  description: 'Block a task on the Architect only with the question he answers, or the post that holds his design.',
  message: 'Write the reason as the one question the Architect answers, ending in a question mark, or as what a design changes and the id of its post. Never a reminder to approve.',
  fix: 'cmod board tasks block <id> "Images on the Board: th_wdrwmruqo5zs-bal" --kind jordan',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod') return
        const words = command.args
        const block = words.indexOf('block')
        if (words[0] !== 'board' || words[1] !== 'tasks' || block !== 2) return
        let kind: string | undefined
        const positional: string[] = []
        for (let i = block + 1; i < words.length; i++) {
          const word = words[i] ?? ''
          if (word === '--kind') kind = words[++i]
          else if (word.startsWith('--kind=')) kind = word.slice('--kind='.length)
          else if (!word.startsWith('--')) positional.push(word)
        }
        const reason = positional[1] ?? ''
        if (kind !== 'jordan') return
        if (REMINDER.test(reason) || !(reason.trimEnd().endsWith('?') || POST.test(reason))) context.report({ node: command })
      },
    }
  },
})
