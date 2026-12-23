import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardNamed, hasMention, mentionsAgent, mentionsJordan } from '../../lib/board.ts'
import { unquoted } from '../../lib/prose.ts'

type Post = { id: string; text: string; by?: { actor?: string } }

export default defineRule({
  description: 'Edit a Board reply only while it @mentions no one, or while it tags only Jordan and he has not posted since.',
  message: 'Its @mention woke its reader, who may already judge the text you would change, as /board says.',
  fix: 'cmod board reply <the id of the post it is about> "@<handle> <the change, as a new post>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, edit, id] = command.args
        if (command.program !== 'cmod' || board !== 'board' || edit !== 'edit' || !id || id.startsWith('--')) return
        const post = id.replace(/^#/, '')
        const replies: Post[] = boardJson([...boardNamed(context.sourceCode.text), 'read', post, '--json'])?.replies ?? []
        const at = replies.findIndex((each) => each.id === post)
        const found = replies[at]
        if (found === undefined || !hasMention(found.text)) return
        // An answer to Jordan quotes the agents he tagged, and addresses none of them.
        const isJordansNewest = mentionsJordan(found.text) && !mentionsAgent(unquoted(found.text)) && !replies.slice(at + 1).some((each) => each.by?.actor === 'person')
        if (!isJordansNewest) context.report({ node: command })
      },
    }
  },
})
