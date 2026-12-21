import { defineRule } from '@cmodjs/rulebook'
import { boardJson, hasMention } from '../../lib/board.ts'

type Post = { id: string; text: string; author?: { handle?: string } }
type Thread = { message: Post; replies: Post[] }

export default defineRule({
  description: 'Block a Board task on another session only after a post of yours @mentions it, never in the reason.',
  message: 'A block wakes no one but Jordan, so the session that acts next never hears of it, as /board says.',
  fix: 'cmod board reply <thread id> "@<handle> <the handoff>", then cmod board tasks block <thread id> "<what it waits on, naming that post>" --kind <who answers>',
  files: ['@command'],
  create(context) {
    const session = context.call?.session
    return {
      Command(command) {
        const [board, tasks, block, thread, reason] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || block !== 'block' || !thread || reason === undefined) return
        const kind = flag(command.args, '--kind')
        if (kind === undefined || kind === 'jordan') return
        if (hasMention(reason)) return context.report({ node: command })
        if (!session || !channels().has(kind)) return
        const read = boardJson(['read', thread.replace(/^#/, ''), '--json']) as Thread | undefined
        if (!read) return
        const named = flag(command.args, '--message')
        const posts = [read.message, ...read.replies]
        const pointed = named ? posts.find((post) => post.id === named.replace(/^#/, '')) : posts.findLast((post) => post.author?.handle === session.slice(0, 8))
        if (!pointed || !hasMention(pointed.text)) context.report({ node: command })
      },
    }
  },
})

function flag(args: string[], name: string): string | undefined {
  const at = args.indexOf(name)
  return at === -1 ? args.find((word) => word.startsWith(`${name}=`))?.slice(name.length + 1) : args[at + 1]
}

function channels(): Set<string> {
  const listed = boardJson(['channels', 'list', '--limit', '500', '--json'])?.channels ?? []
  return new Set((listed as { path: string }[]).map((channel) => channel.path))
}

