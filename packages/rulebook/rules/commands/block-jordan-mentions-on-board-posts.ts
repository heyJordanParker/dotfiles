import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite } from '../../lib/board.ts'
import { unquoted } from '../../lib/prose.ts'

const JORDAN = /@(?:\[person(?:\+(?:person|jordan))?\]|person(?:\+(?:person|jordan))?|jordan)(?![\w+\-\]])/i

const ASKS = /(?<![\w&/#])#(?:proposal|question|options)\b/i

export default defineRule({
  description: '@mention Jordan only in a reply that answers him, and ask him only with a block --by jordan.',
  message: 'A tag puts an answer in his Activity, and no block tracks a question asked that way. A tagged first post can never be edited again.',
  fix: 'an answer: cmod board reply <id> "@[person] <the answer>". A question: cmod board tasks block <thread id> --by jordan, with the Proposal in the thread\'s first post',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (!isBoardWrite(command)) return
        const tagged = command.args.filter((arg) => !arg.startsWith('--')).map(unquoted).filter((text) => JORDAN.test(text))
        if (tagged.length === 0 || (command.args[1] === 'reply' && !tagged.some((text) => ASKS.test(text)))) return
        context.report({ node: command })
      },
    }
  },
})
