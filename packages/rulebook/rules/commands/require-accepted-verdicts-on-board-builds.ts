import { defineRule } from '@cmodjs/rulebook'
import { approvedInParent, buildable, lackOf, readOf, rejected, shipped } from '../../lib/verdicts.ts'

export default defineRule({
  description: 'Move a thread to build only from a design Jarvis accepted, or after Jordan answered its latest design or as a part of a thread approved that way, and a release once every thread it ships is approved and complete.',
  message: 'A build runs from an accepted design, as the Pipeline says. This thread has no accepted verdict since it last moved to review, no answer from Jordan since, and no approved thread it is a part of.{{ unapproved }}',
  fix: "Link the design in the thread's first post, label stage=review, and move to build once Jarvis labels verdict=accepted. A part of an approved design has the line `Part of: #<the design's thread>` in its first post, and the owner of the design's thread files it. When that owner filed this thread, add the line with cmod board edit. When someone else did, ask that owner in the design's thread to file it. For a release, list every thread it ships under `Ships:` in the first post, and it moves once each of those is approved and complete.",
  files: ['@command'],
  create(context) {
    const { ast } = context.sourceCode
    const unblocked = new Set(
      ('commands' in ast ? ast.commands : [])
        .filter((command) => command.program === 'cmod' && command.args[0] === 'board' && command.args[1] === 'tasks' && command.args[2] === 'unblock')
        .map((command) => (command.args[3] ?? '').replace(/^#/, '')),
    )
    return {
      Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        if (command.program !== 'cmod' || words[0] !== 'board') return
        const sets = words.some((word) => word === 'stage=build' || word === '--label=stage=build')
        if (!sets) return
        if (words[1] === 'tasks' && words[2] === 'create') {
          context.report({ node: command, data: { unapproved: '' } })
          return
        }
        const thread = words[2]
        if (words[1] !== 'label' || !thread) return
        const read = readOf(thread, named)
        if (read?.message === undefined) return
        const blocked = read.message.task?.state === 'blocked' && !unblocked.has(thread.replace(/^#/, ''))
        if (blocked) {
          context.report({ node: command, data: { unapproved: '' } })
          return
        }
        if (buildable(read) || approvedInParent(read, named)) return
        const ships = shipped(read)
        const lacks = ships.map((id) => [id, lackOf(id, named)] as const).filter(([, lack]) => lack !== undefined)
        if (ships.length > 0 && lacks.length === 0 && !rejected(read)) return
        const names = lacks.map(([id, lack]) => `#${id} ${lack}`).join(', ')
        context.report({ node: command, data: { unapproved: names && ` It ships threads that are not finished: ${names}.` } })
      },
    }
  },
})
