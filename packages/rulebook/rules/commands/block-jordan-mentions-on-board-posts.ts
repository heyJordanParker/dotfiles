import { defineRule } from '@cmodjs/rulebook'
import { directAgent, isBoardWrite, postedArgs, saysWhatJordanGets, tagsJordanInDirect, withVariables } from '../../lib/board.ts'
import { mentionsJordan, mistagsJordan } from '../../lib/references.ts'

const PERSON = /^@?(?:jordan|person(?:\+person)?)$/i

export default defineRule({
  description: 'Reach Jordan only by a reply that tags him as @[person] and says with one word what it is, never by a tag in a first post outside a direct message or a block on him.',
  message: 'Only a reply comes from the agent that needs his answer, so only a reply wakes it. A block on him, @[person+jordan], and @jordan reach nobody. The Board shows him a question only when the reply holds #question, #options, or #proposal. A direct message holds only his #question and #answer, because a report stands in the thread of its work.',
  fix: 'an answer: cmod board reply <id> "@[person] #answer <the answer>". A question: cmod board reply <thread id> "@[person] #question <the question>", or #options, or #proposal and the whole Proposal, copied from the first post. Finished work: cmod board reply <the thread id of that work> "@[person] #report <the report>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (!isBoardWrite(command)) return
        const [, verb, target = ''] = command.args
        if (verb === 'tasks' && blockersOf(command.args).some((by) => PERSON.test(by))) return context.report({ node: command })
        const texts = postedArgs(command, context.sourceCode.text).filter((arg) => !arg.startsWith('--')).filter(mentionsJordan)
        const isDirect = verb === 'post' && directAgent(withVariables(target, context.sourceCode.text)) !== undefined
        if (isDirect) {
          if (texts.some((text) => mistagsJordan(text) || !tagsJordanInDirect(text))) context.report({ node: command })
          return
        }
        const isReply = verb === 'reply' || (verb === 'edit' && /^#?th_[0-9a-z]+-/.test(target))
        const hasNoWord = texts.some((text) => !saysWhatJordanGets(text))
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
