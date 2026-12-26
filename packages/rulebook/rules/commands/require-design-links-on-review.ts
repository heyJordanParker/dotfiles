import { defineRule } from '@cmodjs/rulebook'
import { readOf, recordOf } from '../../lib/board.ts'

const DESIGN = /\[[^\]]+\]\(\/[^)\s]*docs\/designs\/[^)\s]+\.md\), \[revision \d+\]\(https:\/\/[^)\s]*\/[0-9a-f]{7,40}\/[^)\s]+\)/

export default defineRule({
  description: "Hand a design to review only when its thread's first post, or your first reply on a thread Jordan started, links the design's file and its revision.",
  message: "The reviewer reads the design from the thread's first post, or from its Owner's first reply when Jordan started the thread, as /board says. This one links no design.",
  fix: 'cmod board edit <the thread id, or the id of your first reply when Jordan started it> "<the triage lines, then Design: [<name>/design.md](<the absolute path of docs/designs/<name>/design.md>), [revision <n>](<its link on GitHub>)>", then label stage=review',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const words = command.args
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread) return
        if (!words.slice(3).some((word) => word === 'stage=review' || word === '--label=stage=review')) return
        const read = await readOf(thread)
        if (read?.message !== undefined && !DESIGN.test(recordOf(read)?.text ?? '')) context.report({ node: command })
      },
    }
  },
})
