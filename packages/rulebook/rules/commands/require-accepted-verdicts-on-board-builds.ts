import { defineRule } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'
import { WITHOUT_ITS_SKILL, hasCause } from '../../lib/causes.ts'
import { buildable, partOfAccepted, rejected, shipped, unfinishedOf } from '../../lib/verdicts.ts'

const UNAPPROVED = {
  problem: 'A build runs from a design Jarvis accepted, or one Jordan answered, as the Pipeline says. This thread, or the one it is a part of, has neither, or it is a release with unfinished threads.',
  next: 'Hand the design to review with stage=review, and move it to build once Jarvis labels verdict=accepted or Jordan answers it. For a release, list every thread it ships under `Ships:` in the first post, and it moves once each of those is approved and complete.',
}

export default defineRule({
  description: 'Move a thread, or a part of one, to build only once Jarvis accepted its design or Jordan answered it, and once /root-cause-analysis was run for it, and a release once every thread it ships is approved and complete.',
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
        const ships = shipped(read)
        if (buildable(read) || (await partOfAccepted(read))) {
          if (!(await hasCause(read, commands, context.sourceCode.text))) context.report({ node: command, data: WITHOUT_ITS_SKILL })
          return
        }
        const lacks = await unfinishedOf(ships)
        if (ships.length > 0 && lacks.length === 0 && !rejected(read)) return
        const names = lacks.map(([id, lack]) => `@${id} ${lack}`).join(', ')
        context.report({ node: command, data: { ...UNAPPROVED, problem: UNAPPROVED.problem + (names && ` It ships threads that are not finished: ${names}.`) } })
      },
    }
  },
})
