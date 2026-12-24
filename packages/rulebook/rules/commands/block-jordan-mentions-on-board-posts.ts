import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite, mentionsJordan, mistagsJordan, postedText, saysWhatJordanGets } from '../../lib/board.ts'

const PERSON = /^@?(?:jordan|person(?:\+person)?)$/i

export default defineRule({
  description: 'Reach Jordan only by a reply that tags him as @[person] and says with one word what it is, never by a tag in a first post or a block on him.',
  message: 'Only a reply comes from the agent that needs his answer, so only a reply wakes it. A block on him, @[person+jordan], and @jordan reach nobody. The Board shows him a question only when the reply holds #question, #options, or #proposal.',
  fix: 'an answer: cmod board reply <id> "@[person] #answer <the answer>". A question: cmod board reply <thread id> "@[person] #question <the question>", or #options, or #proposal and the whole Proposal, copied from the first post. Finished work: "@[person] #report <the report>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (!isBoardWrite(command)) return
        const [, verb, target = ''] = command.args
        if (verb === 'tasks' && blockersOf(command.args).some((by) => PERSON.test(by))) return context.report({ node: command })
        const texts = command.args.filter((arg) => !arg.startsWith('--')).filter(mentionsJordan)
        const isReply = verb === 'reply' || (verb === 'edit' && /^#?th_[0-9a-z]+-/.test(target))
        const hasNoWord = texts.some((text) => !saysWhatJordanGets(postedText(text, context.sourceCode.text)))
        if (texts.some(mistagsJordan) || (texts.length > 0 && !isReply) || hasNoWord) context.report({ node: command })
      },
    }
  },
})

function blockersOf(args: readonly string[]): string[] {
  return args.flatMap((arg, index) => {
    if (arg === '--by' || arg === '--blocked-by') return [args[index + 1] ?? '']
    return /^--(?:blocked-)?by=/.test(arg) ? [arg.slice(arg.indexOf('=') + 1)] : []
  })
}
