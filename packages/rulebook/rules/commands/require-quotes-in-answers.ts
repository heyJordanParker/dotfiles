import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, mentionsJordan } from '../../lib/board.ts'
import { holdsWordsOf, postsOfJordan, quotesOfJordan } from '../../lib/said.ts'

export default defineRule({
  description: 'Answer a post of Jordan on the Board under the words of his it answers.',
  message: 'This answers Jordan and quotes none of his words, so he cannot see which part of his post it answers. His last post in this thread is #{{ post }}.',
  fix: "cmod board reply <his post's id> \"@[person] #answer > <each part of his post, unchanged, in his order> <your answer under it>\", each quote on lines of its own",
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, reply, target = '', ...rest] = command.args
        if (command.program !== 'cmod' || board !== 'board' || reply !== 'reply') return
        const text = rest.filter((arg) => !arg.startsWith('--')).join('\n')
        if (!mentionsJordan(text)) return
        const named = boardNamed(context.sourceCode.text)
        const here = postsOfJordan(target.replace(/^#/, '').split('-')[0] as string, named)
        const last = here.at(-1)
        if (last === undefined) return
        const quoted = text.split('\n').filter((line) => line.startsWith('>') && !/^>\s*(?:\[!|<cite>)/.test(line))
        const cited = quotesOfJordan(text).flatMap(({ source }) => (source?.post === undefined ? [] : postsOfJordan(source.post, named)))
        if ([...here, ...cited].some((said) => quoted.some((line) => holdsWordsOf(line, said)))) return
        context.report({ node: command, data: { post: last.id } })
      },
    }
  },
})
