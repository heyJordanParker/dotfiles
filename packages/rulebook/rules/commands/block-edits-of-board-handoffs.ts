import { defineRule } from '@cmodjs/rulebook'
import { boardJson, hasMention } from '../../lib/board.ts'

type Post = { id: string; text: string }

export default defineRule({
  description: 'Edit a Board post only while it @mentions no one.',
  message: 'Its @mention woke its reader, who may already judge the text you would change, as /board says.',
  fix: 'cmod board reply <thread id> "@<handle> <the change, naming its revision, such as Plan v2>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, edit, id] = command.args
        if (command.program !== 'cmod' || board !== 'board' || edit !== 'edit' || !id || id.startsWith('--')) return
        const post = id.replace(/^#/, '')
        const read = boardJson(['read', post, '--json'])
        const posts: Post[] = read ? [read.message, ...(read.replies ?? [])] : []
        const found = posts.find((each) => each?.id === post)
        if (found && hasMention(found.text)) context.report({ node: command })
      },
    }
  },
})
