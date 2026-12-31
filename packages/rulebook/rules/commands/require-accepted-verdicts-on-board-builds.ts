import { defineRule } from '@cmodjs/rulebook'
import { isThreadId, readOf } from '../../lib/board.ts'
import { WITHOUT_ITS_SKILL, hasCause } from '../../lib/causes.ts'
import { buildable, isRelease, rejected, releaseMembers, unfinishedOf } from '../../lib/verdicts.ts'

const UNAPPROVED = {
  problem: 'This thread was handed to Jordan at stage=review and has no review of his since, or it is a release with unfinished threads.',
  next: 'Move a thread you handed to review to build once Jordan labels verdict=accepted or answers it after the handover. A release titled `Release <version>` moves once every thread labeled `release=<version>` is complete.',
}

const BLOCKED = {
  problem: 'This thread is blocked.',
  next: 'Unblock it with `cmod board tasks unblock <thread>` in the same command once what blocked it is gone.',
}

export default defineRule({
  description: 'Move a thread handed to review to build only once Jordan reviewed its design, every thread only once /root-cause-analysis was run for it, and a release once every thread labeled with it is complete.',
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
        const creates = words[1] === 'tasks' && words[2] === 'create'
        const thread = creates ? words[3] : words[1] === 'label' ? words[2] : undefined
        // A task filed in a channel at build has no cause written yet. A task made of an existing thread is judged as its label is.
        if (creates && !isThreadId(thread ?? '')) {
          context.report({ node: command, data: WITHOUT_ITS_SKILL })
          return
        }
        if (!thread) return
        const read = await readOf(thread)
        if (read?.message === undefined) return
        const blocked = read.message.task?.state === 'blocked' && !unblocked.has(thread.replace(/^#/, ''))
        if (blocked) {
          context.report({ node: command, data: BLOCKED })
          return
        }
        if (!isRelease(read.message)) {
          if (!buildable(read)) context.report({ node: command, data: UNAPPROVED })
          else if (!(await hasCause(read, commands, context.sourceCode.text))) context.report({ node: command, data: WITHOUT_ITS_SKILL })
          return
        }
        const members = await releaseMembers(read)
        const lacks = await unfinishedOf(members)
        if (members.length > 0 && lacks.length === 0 && !rejected(read)) return
        const names = members.length === 0 ? 'no thread carries its label' : lacks.map(([id, lack]) => `@${id} ${lack}`).join(', ')
        context.report({ node: command, data: { ...UNAPPROVED, problem: UNAPPROVED.problem + (names && ` It ships threads that are not finished: ${names}.`) } })
      },
    }
  },
})
