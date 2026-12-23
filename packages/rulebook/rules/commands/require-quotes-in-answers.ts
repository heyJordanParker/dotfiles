import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardNamed, mentionsJordan } from '../../lib/board.ts'
import { holdsWordsOf, isQuoted, postsOfJordan, quotesOfJordan, unanswered } from '../../lib/said.ts'

type Post = { readonly text?: string; readonly by?: { readonly actor?: string } }

export default defineRule({
  description: 'Answer every sentence of a post of Jordan on the Board, each under his own words.',
  message: '{{ lack }}',
  fix: "cmod board reply <his post's id> \"@[person] #answer > <each part of his post, unchanged, in his order> <your answer under it>\", each quote on lines of its own. For a part another agent or thread has, write > ... in its place and name that agent or thread under it.",
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, reply, target = '', ...rest] = command.args
        if (command.program !== 'cmod' || board !== 'board' || reply !== 'reply') return
        const text = rest.filter((arg) => !arg.startsWith('--')).join('\n')
        if (!mentionsJordan(text)) return
        const named = boardNamed(context.sourceCode.text)
        const under = target.replace(/^#/, '')
        const thread = under.split('-')[0] as string
        const here = postsOfJordan(thread, named)
        const last = here.at(-1)
        if (last === undefined) return
        const quoted = text.split('\n').filter(isQuoted)
        const cited = quotesOfJordan(text).flatMap(({ source }) => (source?.post === undefined ? [] : postsOfJordan(source.post, named)))
        if (![...here, ...cited].some((said) => quoted.some((line) => holdsWordsOf(line, said)))) {
          return context.report({ node: command, data: { lack: `This answers Jordan and quotes none of his words, so he cannot see which part of his post it answers. His last post in this thread is #${last.id}.` } })
        }
        // A main reply answers the last post of his that it quotes.
        const answered = under === thread ? here.findLast((said) => quoted.some((line) => holdsWordsOf(line, said))) : here.find(({ id }) => id === under)
        if (answered === undefined) return
        const read: { readonly message?: Post; readonly replies?: readonly Post[] } | undefined = boardJson([...named, 'read', thread, '--json'])
        const replies = read?.replies ?? []
        const agents = [read?.message, ...replies].flatMap((post) => (post === undefined || post.by?.actor === 'person' ? [] : [post.text ?? '']))
        const open = unanswered(text, agents.filter(mentionsJordan), answered, agents)
        if (open.length > 0) context.report({ node: command, data: { lack: `No answer to Jordan holds these words of his post #${answered.id}: ${open.map((part) => `"${part}"`).join(', ')}.` } })
      },
    }
  },
})
