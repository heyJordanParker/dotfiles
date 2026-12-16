import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: 'Block a task on the Architect only with the question he answers.',
  message: 'Write the reason as the one question the Architect answers, ending in a question mark.',
  fix: 'cmod board tasks block <id> "May loops track their items as Board threads instead of queue.md?" --kind jordan',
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
        if (kind === 'jordan' && !reason.trimEnd().endsWith('?')) context.report({ node: command })
      },
    }
  },
})
