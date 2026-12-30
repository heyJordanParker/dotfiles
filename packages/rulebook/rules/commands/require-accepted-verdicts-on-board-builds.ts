import { defineRule } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'
import { WITHOUT_ITS_SKILL, hasCause } from '../../lib/causes.ts'
import { buildable, isRelease, rejected, releaseMembers, unfinishedOf } from '../../lib/verdicts.ts'

const UNAPPROVED = {
  problem: 'A build runs only from a design Jordan reviewed, as the Pipeline says. This thread has no review of his, or it is a release with unfinished threads.',
  next: 'Hand the design to Jordan with stage=review and a reply that tags him, and move it to build once he labels verdict=accepted or answers it. A release titled `Release <version>` moves once every thread labeled `release=<version>` is approved and complete.',
}

export default defineRule({
  description: 'Move a thread to build only once Jordan reviewed its design, and once /root-cause-analysis was run for it, and a release once every thread labeled with it is approved and complete.',
  message: '{{ problem }}',
  fix: '{{ next }}',
  files: ['@command'],
  create(context) {
    const { ast } = context.sourceCode
    const commands = 'commands' in ast ? ast.commands : []
    const unblocked = new Set(
      commands
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'tasks' && command.args[2] === 'unblock')
        .map((command) => (command.args[3] ?? '').replace(/^#/, '')),
    )
    return {
      async Command(command) {
        const words = command.args
        if (command.program !== 'cmod' || words[0] !== 'board') return
        const sets = words.some((word) => word === 'stage=build' || word === '--label=stage=build')
        if (!sets) return
        if (words[1] === 'tasks' && words[2] === 'create') {
          context.report({ node: command, data: UNAPPROVED })
          return
        }
        const thread = words[2]
        if (words[1] !== 'label' || !thread) return
        const read = await readOf(thread)
        if (read?.message === undefined) return
        const blocked = read.message.task?.state === 'blocked' && !unblocked.has(thread.replace(/^#/, ''))
        if (blocked) {
          context.report({ node: command, data: UNAPPROVED })
          return
        }
        if (!isRelease(read.message)) {
          if (!buildable(read)) context.report({ node: command, data: UNAPPROVED })
          else if (!(await hasCause(read, commands, context.sourceCode.text))) context.report({ node: command, data: WITHOUT_ITS_SKILL })
          return
        }
        const members = await releaseMembers(read)
        const lacks = await unfinishedOf(members)
        if (buildable(read) || (members.length > 0 && lacks.length === 0 && !rejected(read))) return
        const names = members.length === 0 ? 'no thread carries its label' : lacks.map(([id, lack]) => `@${id} ${lack}`).join(', ')
        context.report({ node: command, data: { ...UNAPPROVED, problem: UNAPPROVED.problem + (names && ` It ships threads that are not finished: ${names}.`) } })
      },
    }
  },
})
