import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardNamed, mentionsJordan, postedArgs } from '../../lib/board.ts'
import { withoutCode } from '../../lib/prose.ts'

type Post = { readonly id?: string; readonly text?: string; readonly replyTo?: string | null; readonly by?: { readonly actor?: string }; readonly author?: { readonly handle?: string; readonly name?: string } }

const AGENTS = /@\[person\+([\w-]+)\]|@([0-9a-f]{8})\b/g

export default defineRule({
  description: "Answer a Board post under it, Jordan's included, and write a main reply only to ask Jordan or tell him how the work goes.",
  message: 'Jordan follows a thread by its main replies, and this one speaks to an agent. The posts it can be about: {{ posts }}.',
  fix: 'cmod board reply <the id of the post it is about> "<the same text>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, reply, target = '', ...rest] = postedArgs(command, context.sourceCode.text)
        if (command.program !== 'cmod' || board !== 'board' || reply !== 'reply' || !/^#?th_[0-9a-z]+$/.test(target)) return
        const text = rest.filter((arg) => !arg.startsWith('--')).join('\n')
        const agents = [...withoutCode(text).matchAll(AGENTS)].map((match) => match[1] ?? match[2] ?? '')
        if (agents.length === 0 || mentionsJordan(text)) return
        const replies: readonly Post[] = boardJson([...boardNamed(context.sourceCode.text), 'read', target.replace(/^#/, ''), '--json'])?.replies ?? []
        if (replies.length === 0) return
        const newest = agents.map((agent) => replies.findLast((post) => isBy(post, agent)))
        const about = replies.filter((post) => post.replyTo == null || newest.includes(post))
        context.report({ node: command, data: { posts: about.map(line).join(', ') } })
      },
    }
  },
})

function isBy(post: Post, agent: string): boolean {
  return post.by?.actor === `person+${agent}` || post.author?.handle === agent.slice(0, 8)
}

function line(post: Post): string {
  const words = (post.text ?? '').replace(/@\[person[^\]]*\]|[*#>`]/g, '').trim().split(/\s+/).slice(0, 9).join(' ')
  return `${post.id} by ${post.author?.name ?? 'an agent'} "${words}"`
}
