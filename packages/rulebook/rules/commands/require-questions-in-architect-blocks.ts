import { defineRule } from '@cmodjs/rulebook'

const REASON = /^Your question is in #?(?:th_[0-9a-z]{8,}(?:-[0-9a-z]+)?|[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}-[0-9a-z]+|[0-9a-f]{8}-[0-9a-z]{1,4})\.?$/

export default defineRule({
  description: 'Block a task on the Architect only with "Your question is in #<post id>".',
  message: 'The block is only a pointer. The post it names holds his question, with every option he picks from.',
  fix: 'cmod board tasks block <thread id> "Your question is in #<post id>" --kind jordan',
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
        if (!REASON.test(reason.trim())) context.report({ node: command })
      },
    }
  },
})
