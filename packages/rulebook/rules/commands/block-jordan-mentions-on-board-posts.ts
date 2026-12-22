import { defineRule } from '@cmodjs/rulebook'
import { isBoardWrite } from '../../lib/board.ts'
import { unquoted } from '../../lib/prose.ts'

const JORDAN = /@(?:\[person(?:\+(?:person|jordan))?\]|person(?:\+(?:person|jordan))?|jordan)(?![\w+\-\]])/i

export default defineRule({
  description: 'Ask Jordan on the Board only with a block of kind jordan, never an @mention.',
  message: 'A post that @mentions Jordan reaches him outside his Inbox, so no block tracks his answer and the thread sits idle after he gives it.',
  fix: 'cmod board tasks block <thread id> "Your question is in #<the id of the post that holds the Proposal>" --kind jordan',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (isBoardWrite(command) && command.args.some((arg) => !arg.startsWith('--') && JORDAN.test(unquoted(arg)))) context.report({ node: command })
      },
    }
  },
})
