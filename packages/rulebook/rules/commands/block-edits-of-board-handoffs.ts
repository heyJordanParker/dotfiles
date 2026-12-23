import { defineRule } from '@cmodjs/rulebook'
import { boardJson, hasMention } from '../../lib/board.ts'

type Post = { id: string; text: string }

export default defineRule({
  description: 'Edit a Board reply only while it @mentions no one.',
  message: 'Its @mention woke its reader, who may already judge the text you would change, as /board says.',
  fix: 'cmod board reply <the id of the post it is about> "@<handle> <the change, as a new post>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, edit, id] = command.args
        if (command.program !== 'cmod' || board !== 'board' || edit !== 'edit' || !id || id.startsWith('--')) return
        const post = id.replace(/^#/, '')
        const replies: Post[] = boardJson(['read', post, '--json'])?.replies ?? []
        const found = replies.find((each) => each.id === post)
        if (found && hasMention(found.text)) context.report({ node: command })
      },
    }
  },
})
