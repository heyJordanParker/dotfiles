import { type Command, defineRule } from '@cmodjs/rulebook'
import { startedDefinition } from '../../lib/session.ts'
import { shellOf } from '../../lib/shell.ts'

const NAME = /^[A-Za-z0-9_@][A-Za-z0-9_@-]*$/

export default defineRule({
  description: "Don't change branches in a Subagent.",
  message: 'The worktree is shared, so a branch change moves HEAD under the main session and every sibling. Say in your report that the work needs a branch change.',
  files: ['@command'],
  async create(context) {
    const { call } = context
    const commands = shellOf(context)?.commands ?? []
    const changes = commands.filter(changesBranch)
    if (call === undefined || changes.length === 0 || commands.some(({ args }) => args.includes('--'))) return {}
    if ((await startedDefinition(call)) === undefined) return {}
    for (const node of changes) context.report({ node })
    return {}
  },
})

function changesBranch({ program, args }: Command): boolean {
  if (program !== 'git') return false
  const [subcommand, first = ''] = args
  return subcommand === 'switch' || (subcommand === 'branch' && /^-[mMdD]/.test(first)) || (subcommand === 'checkout' && (/^-[bB]/.test(first) || NAME.test(first)))
}
